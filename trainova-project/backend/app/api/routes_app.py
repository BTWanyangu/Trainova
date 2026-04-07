from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.form_analysis import FormAnalysis
from app.models.recommendation import Recommendation
from app.models.user import User
from app.models.workout import Exercise, WorkoutPlanItem
from app.services.auth import get_current_user

router = APIRouter()


@router.get('/dashboard')
def dashboard(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    today_items = db.query(WorkoutPlanItem).filter(WorkoutPlanItem.user_id == current_user.id, WorkoutPlanItem.day_code == 'Mon').order_by(WorkoutPlanItem.order_index.asc()).all()
    return {
        'welcomeMessage': "You're on a 7-day streak. Keep up the momentum!",
        'cards': [
            {'title': 'Current Streak', 'value': '7 days', 'subtitle': 'Personal best: 14 days'},
            {'title': 'Bench Press', 'value': '+5kg', 'subtitle': '90kg → 95kg this month'},
            {'title': 'This Week', 'value': '3 of 4', 'subtitle': 'workouts complete'},
            {'title': 'Readiness', 'value': 'Good', 'subtitle': 'Ready to train hard'},
        ],
        'todayWorkout': {'title': 'Push Day - Upper Body', 'items': [{'name': i.exercise_name, 'sets': i.sets, 'reps': i.reps} for i in today_items]},
        'coachPreview': [
            {'title': 'Increase Bench Press Weight', 'body': "You've completed all reps for 3 consecutive sessions. Time to progress!"},
            {'title': 'Consider a Deload Week', 'body': "You've been training hard for 6 weeks. A lighter week could boost recovery."},
            {'title': 'Add Hamstring Volume', 'body': 'Your quad-to-hamstring ratio suggests adding 1-2 more hamstring exercises.'},
        ],
    }


@router.get('/plan')
def get_plan(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    by_day = {}
    for day in days:
        items = db.query(WorkoutPlanItem).filter(WorkoutPlanItem.user_id == current_user.id, WorkoutPlanItem.day_code == day).order_by(WorkoutPlanItem.order_index.asc()).all()
        by_day[day] = [
            {'id': i.id, 'exerciseName': i.exercise_name, 'bodyPart': i.body_part, 'sets': i.sets, 'reps': i.reps, 'rest': i.rest, 'note': i.note}
            for i in items
        ]
    return {
        'program': {
            'name': 'Push/Pull/Legs', 'frequency': '6 days per week', 'focus': 'Muscle Hypertrophy', 'duration': '12 weeks',
            'weeklyCompleted': '3 / 6', 'totalVolume': '12,450 kg', 'avgDuration': '68 min',
            'tip': 'Once you can complete the upper range of reps for all sets, increase the weight by 2.5-5kg.'
        },
        'schedule': by_day,
    }


@router.get('/exercises')
def get_exercises(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    exercises = db.query(Exercise).order_by(Exercise.name.asc()).all()
    return [{'id': i.id, 'name': i.name, 'muscle': i.muscle, 'equipment': i.equipment, 'level': i.level, 'imageUrl': i.image_url, 'description': i.description} for i in exercises]


@router.get('/recommendations')
def get_recommendations(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    items = db.query(Recommendation).filter(Recommendation.user_id == current_user.id).all()
    return [{'id': i.id, 'title': i.title, 'body': i.body, 'category': i.category, 'actionLabel': i.action_label} for i in items]


@router.get('/progress')
def get_progress(current_user: User = Depends(get_current_user)):
    return {
        'summary': [
            {'title': 'Strength Gain', 'value': '+18%', 'tag': '+5kg avg'},
            {'title': 'Body Weight', 'value': '75.5kg', 'tag': '+1.2kg'},
            {'title': 'Streak', 'value': '7 days', 'tag': 'Active'},
            {'title': 'Workouts', 'value': '48', 'tag': '12 weeks'},
        ],
        'volume': [{'week': f'W{i+1}', 'value': v} for i, v in enumerate([12100,12900,13550,11000,13950,14500,14900,12100,15600,16000,16400,16800])],
        'lifts': [
            {'name': 'Bench Press', 'current': '95kg', 'starting': '80kg', 'gain': '+15kg', 'values': [80,82,85,88,90,92,95]},
            {'name': 'Squat', 'current': '120kg', 'starting': '100kg', 'gain': '+20kg', 'values': [100,105,108,110,112,115,120]},
            {'name': 'Deadlift', 'current': '140kg', 'starting': '125kg', 'gain': '+15kg', 'values': [125,128,130,132,134,136,140]},
            {'name': 'Overhead Press', 'current': '55kg', 'starting': '45kg', 'gain': '+10kg', 'values': [45,47,49,50,52,53,55]},
        ]
    }


@router.get('/recovery')
def get_recovery(current_user: User = Depends(get_current_user)):
    return {
        'checkin': {'soreness': 4, 'sleep': 5.5},
        'tips': [
            {'title': 'Prioritize Sleep', 'body': 'Aim for 7-9 hours per night for optimal recovery'},
            {'title': 'Stay Hydrated', 'body': 'Drink at least 3-4 liters of water daily'},
            {'title': 'Active Recovery', 'body': 'Light cardio or stretching on rest days'},
        ],
        'history': [
            {'day': 'Day 7', 'sleep': '7h', 'soreness': 1}, {'day': 'Day 6', 'sleep': '6h', 'soreness': 3}, {'day': 'Day 5', 'sleep': '7h', 'soreness': 3},
            {'day': 'Day 4', 'sleep': '7h', 'soreness': 2}, {'day': 'Day 3', 'sleep': '6h', 'soreness': 3}, {'day': 'Day 2', 'sleep': '7h', 'soreness': 1}, {'day': 'Day 1', 'sleep': '5h', 'soreness': 3},
        ]
    }


@router.get('/nutrition')
def get_nutrition(current_user: User = Depends(get_current_user)):
    return {
        'macros': [
            {'title': 'Calories', 'value': '2100 / 2800', 'progress': 75}, {'title': 'Protein', 'value': '140 / 180', 'progress': 78},
            {'title': 'Carbs', 'value': '220 / 320', 'progress': 69}, {'title': 'Water (L)', 'value': '2.5 / 3.5', 'progress': 71},
        ],
        'phase': 'Bulking Phase',
        'tips': [
            {'title': 'Eat in a Caloric Surplus', 'body': 'Aim for 300-500 calories above maintenance'},
            {'title': 'Hit Your Protein Target', 'body': '1.6-2.2g per kg of body weight daily'},
            {'title': 'Time Your Carbs', 'body': 'Focus carbs around your workouts for energy'},
            {'title': "Don't Fear Fats", 'body': 'Healthy fats support hormone production'},
        ]
    }


@router.get('/gear')
def get_gear(current_user: User = Depends(get_current_user)):
    return {
        'mustHave': [
            {'title': 'Training Shoes', 'tag': 'Essential', 'body': 'Flat-soled shoes for stability during lifts', 'budget': '$60-150'},
            {'title': 'Gym Bag', 'tag': 'Essential', 'body': 'To carry your gear and essentials', 'budget': '$20-50'},
            {'title': 'Water Bottle', 'tag': 'Essential', 'body': 'Stay hydrated during workouts', 'budget': '$10-30'},
            {'title': 'Workout Clothes', 'tag': 'Essential', 'body': 'Comfortable, breathable athletic wear', 'budget': '$50-100'},
            {'title': 'Towel', 'tag': 'Helpful', 'body': 'Wipe down equipment and yourself', 'budget': '$5-15'},
        ],
        'extras': [
            {'title': 'Lifting Belt', 'tag': 'Helpful', 'body': 'Support for heavy squats and deadlifts', 'budget': '$40-100'},
            {'title': 'Wrist Wraps', 'tag': 'Optional', 'body': 'Wrist support for pressing movements', 'budget': '$15-30'},
            {'title': 'Lifting Straps', 'tag': 'Optional', 'body': 'Help with grip on heavy pulling exercises', 'budget': '$15-35'},
        ]
    }


@router.get('/form-analysis')
def get_form_analysis(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    items = db.query(FormAnalysis).filter(FormAnalysis.user_id == current_user.id).all()
    return {
        'bestPractices': ['Film from the side', 'Full body in frame', 'Good lighting', 'Complete 3-5 reps'],
        'items': [{'id': i.id, 'exerciseName': i.exercise_name, 'analyzedAt': i.analyzed_at, 'score': i.score, 'goodNote': i.good_note, 'improveNote': i.improve_note, 'watchNote': i.watch_note} for i in items],
    }


@router.get('/profile')
def get_profile(current_user: User = Depends(get_current_user)):
    return {
        'fullName': current_user.full_name, 'email': current_user.email, 'age': current_user.age, 'gender': current_user.gender,
        'heightCm': current_user.height_cm, 'weightKg': current_user.weight_kg, 'membership': current_user.membership,
        'nextBillingDate': current_user.next_billing_date, 'achievements': [{'title': '7-Day Streak', 'body': 'Keep it up!'}],
    }
