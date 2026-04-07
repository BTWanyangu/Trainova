from pydantic import BaseModel
from typing import List, Optional


class DashboardCard(BaseModel):
    title: str
    value: str
    subtitle: str
    tag: Optional[str] = None


class WorkoutExerciseItem(BaseModel):
    name: str
    sets: int
    reps: str


class TodayWorkout(BaseModel):
    title: str
    items: List[WorkoutExerciseItem]


class CoachSuggestion(BaseModel):
    title: str
    body: str


class DashboardResponse(BaseModel):
    welcomeMessage: str
    cards: List[DashboardCard]
    todayWorkout: TodayWorkout
    coachPreview: List[CoachSuggestion]