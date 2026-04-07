from datetime import datetime
from sqlalchemy.orm import Session

from app.core.security import hash_password
from app.db.database import SessionLocal
from app.models.user import User
from app.models.exercise import Exercise
from app.models.workout_plan import WorkoutPlan, WorkoutPlanItem, WorkoutExercise
from app.models.recommendation import Recommendation


def seed_database() -> None:
    db: Session = SessionLocal()

    try:
        user = db.query(User).filter(User.email == "alex@example.com").first()
        if not user:
            user = User(
                full_name="Alex Morgan",
                email="alex@example.com",
                password_hash=hash_password("password123"),
                streak_days=7,
                weekly_target=4,
                bench_starting=90,
                bench_current=95,
                readiness_status="Good",
            )
            db.add(user)
            db.commit()
            db.refresh(user)

        exercise_names = [
            ("Barbell Bench Press", "Chest", "Pectorals", "Barbell"),
            ("Incline Dumbbell Press", "Chest", "Upper Chest", "Dumbbell"),
            ("Cable Fly", "Chest", "Pectorals", "Cable"),
            ("Overhead Press", "Shoulders", "Delts", "Barbell"),
            ("Lateral Raise", "Shoulders", "Side Delts", "Dumbbell"),
            ("Triceps Pushdown", "Arms", "Triceps", "Cable"),
        ]

        existing = {e.name for e in db.query(Exercise).all()}
        for name, body_part, target_muscle, equipment in exercise_names:
          if name not in existing:
              db.add(
                  Exercise(
                      name=name,
                      body_part=body_part,
                      target_muscle=target_muscle,
                      equipment=equipment,
                      difficulty="Intermediate",
                      instructions=f"Perform {name} with controlled form.",
                      image_url="",
                  )
              )
        db.commit()

        plan = (
            db.query(WorkoutPlan)
            .filter(WorkoutPlan.user_id == user.id, WorkoutPlan.is_active == True)
            .first()
        )

        if not plan:
            plan = WorkoutPlan(
                user_id=user.id,
                title="Power Hypertrophy Split",
                phase="Strength Accumulation",
                is_active=True,
            )
            db.add(plan)
            db.commit()
            db.refresh(plan)

            item = WorkoutPlanItem(
                workout_plan_id=plan.id,
                day_name="Tuesday",
                workout_title="Push Day - Upper Body",
                focus_area="Chest, Shoulders, Triceps",
                order_index=1,
            )
            db.add(item)
            db.commit()
            db.refresh(item)

            exercises = db.query(Exercise).filter(
                Exercise.name.in_([
                    "Barbell Bench Press",
                    "Incline Dumbbell Press",
                    "Cable Fly",
                    "Overhead Press",
                    "Lateral Raise",
                    "Triceps Pushdown",
                ])
            ).all()

            order = 1
            for exercise in exercises:
                db.add(
                    WorkoutExercise(
                        workout_plan_item_id=item.id,
                        exercise_id=exercise.id,
                        sets=4 if order <= 2 else 3,
                        reps="6-8" if order == 1 else "8-12",
                        order_index=order,
                    )
                )
                order += 1

            db.add(
                Recommendation(
                    user_id=user.id,
                    title="Increase Bench Press Weight",
                    body="You’ve completed all reps for 3 consecutive sessions. Consider a small increase next session.",
                    priority="high",
                    is_active=True,
                    created_at=datetime.utcnow(),
                )
            )

            db.add(
                Recommendation(
                    user_id=user.id,
                    title="Consider a Deload Week",
                    body="Training intensity has been high for several weeks. A lighter week may improve recovery and performance.",
                    priority="medium",
                    is_active=True,
                    created_at=datetime.utcnow(),
                )
            )

            db.commit()

    finally:
        db.close()