from datetime import datetime, timedelta
from sqlalchemy.orm import Session, joinedload

from app.models.user import User
from app.models.workout_plan import WorkoutPlan, WorkoutPlanItem, WorkoutExercise
from app.models.workout_log import WorkoutLog
from app.models.recommendation import Recommendation
from app.schemas.dashboard import (
    DashboardResponse,
    DashboardCard,
    TodayWorkout,
    WorkoutExerciseItem,
    CoachSuggestion,
)


def _get_today_name() -> str:
    return datetime.utcnow().strftime("%A")


def _build_welcome_message(user: User) -> str:
    streak = getattr(user, "streak_days", 0) or 0
    return f"You're on a {streak}-day streak. Keep up the momentum!"


def _get_weekly_workouts_completed(db: Session, user_id: int) -> int:
    now = datetime.utcnow()
    week_start = now - timedelta(days=now.weekday())
    return (
        db.query(WorkoutLog)
        .filter(WorkoutLog.user_id == user_id, WorkoutLog.completed_at >= week_start)
        .count()
    )


def _get_current_streak(user: User) -> int:
    return getattr(user, "streak_days", 0) or 0


def _get_strength_delta(user: User) -> int:
    current = getattr(user, "bench_current", 0) or 0
    starting = getattr(user, "bench_starting", 0) or 0
    return int(round(current - starting))


def _get_readiness(user: User) -> str:
    return getattr(user, "readiness_status", "Good") or "Good"


def _build_cards(db: Session, user: User) -> list[DashboardCard]:
    streak = _get_current_streak(user)
    weekly_completed = _get_weekly_workouts_completed(db, user.id)
    weekly_target = getattr(user, "weekly_target", 4) or 4
    strength_delta = _get_strength_delta(user)
    readiness = _get_readiness(user)

    return [
        DashboardCard(
            title="Current Streak",
            value=f"{streak} days",
            subtitle=f"Personal best: {max(streak, 14)} days",
            tag=f"{streak} days",
        ),
        DashboardCard(
            title="Bench Press",
            value=f"+{strength_delta}kg" if strength_delta >= 0 else f"{strength_delta}kg",
            subtitle=f"{getattr(user, 'bench_starting', 0)}kg → {getattr(user, 'bench_current', 0)}kg this block",
            tag=f"+{strength_delta}kg" if strength_delta >= 0 else f"{strength_delta}kg",
        ),
        DashboardCard(
            title="This Week",
            value=f"{weekly_completed} of {weekly_target}",
            subtitle="workouts complete",
            tag=None,
        ),
        DashboardCard(
            title="Readiness",
            value=readiness,
            subtitle="Ready to train hard" if readiness.lower() == "good" else "Adjust intensity today",
            tag=readiness,
        ),
    ]


def _get_today_workout(db: Session, user: User) -> TodayWorkout:
    today_name = _get_today_name()

    plan_item = (
        db.query(WorkoutPlanItem)
        .join(WorkoutPlan, WorkoutPlan.id == WorkoutPlanItem.workout_plan_id)
        .options(joinedload(WorkoutPlanItem.exercises).joinedload(WorkoutExercise.exercise))
        .filter(
            WorkoutPlan.user_id == user.id,
            WorkoutPlan.is_active == True,
            WorkoutPlanItem.day_name == today_name,
        )
        .order_by(WorkoutPlanItem.order_index.asc())
        .first()
    )

    if not plan_item:
        plan_item = (
            db.query(WorkoutPlanItem)
            .join(WorkoutPlan, WorkoutPlan.id == WorkoutPlanItem.workout_plan_id)
            .options(joinedload(WorkoutPlanItem.exercises).joinedload(WorkoutExercise.exercise))
            .filter(
                WorkoutPlan.user_id == user.id,
                WorkoutPlan.is_active == True,
            )
            .order_by(WorkoutPlanItem.order_index.asc())
            .first()
        )

    if not plan_item:
        return TodayWorkout(
            title="No workout scheduled yet",
            items=[],
        )

    items = [
        WorkoutExerciseItem(
            name=we.exercise.name if we.exercise else "Exercise",
            sets=we.sets,
            reps=we.reps,
        )
        for we in sorted(plan_item.exercises, key=lambda x: x.order_index)
    ]

    return TodayWorkout(
        title=plan_item.workout_title,
        items=items,
    )


def _build_coach_preview(db: Session, user: User) -> list[CoachSuggestion]:
    db_suggestions = (
        db.query(Recommendation)
        .filter(Recommendation.user_id == user.id, Recommendation.is_active == True)
        .order_by(Recommendation.created_at.desc())
        .limit(3)
        .all()
    )

    if db_suggestions:
        return [
            CoachSuggestion(title=item.title, body=item.body)
            for item in db_suggestions
        ]

    weekly_completed = _get_weekly_workouts_completed(db, user.id)
    weekly_target = getattr(user, "weekly_target", 4) or 4
    strength_delta = _get_strength_delta(user)
    readiness = _get_readiness(user).lower()

    suggestions: list[CoachSuggestion] = []

    if strength_delta >= 5:
        suggestions.append(
            CoachSuggestion(
                title="Increase Bench Press Weight",
                body="Your pressing trend is improving well. Consider a small load increase next session if technique stays clean.",
            )
        )

    if weekly_completed >= weekly_target:
        suggestions.append(
            CoachSuggestion(
                title="Strong Weekly Adherence",
                body="You’ve already hit your weekly target. Prioritize recovery quality so you can sustain the next block.",
            )
        )

    if readiness != "good":
        suggestions.append(
            CoachSuggestion(
                title="Adjust Today’s Intensity",
                body="Your current readiness is below optimal. Reduce intensity slightly and focus on execution quality.",
            )
        )

    if not suggestions:
        suggestions = [
            CoachSuggestion(
                title="Stay Consistent",
                body="Keep stacking sessions. The next best improvement is your next well-executed workout.",
            ),
            CoachSuggestion(
                title="Log More Sessions",
                body="As you complete more workouts, your dashboard recommendations will become more personalized.",
            ),
            CoachSuggestion(
                title="Track Recovery Daily",
                body="Adding simple recovery inputs helps the system recommend better training intensity and volume.",
            ),
        ]

    return suggestions[:3]


def build_dashboard(db: Session, user: User) -> DashboardResponse:
    return DashboardResponse(
        welcomeMessage=_build_welcome_message(user),
        cards=_build_cards(db, user),
        todayWorkout=_get_today_workout(db, user),
        coachPreview=_build_coach_preview(db, user),
    )