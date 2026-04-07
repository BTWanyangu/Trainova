from datetime import date
from sqlalchemy import Integer, String, ForeignKey, Boolean
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.database import Base


class WorkoutPlan(Base):
    __tablename__ = "workout_plans"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), index=True)
    title: Mapped[str] = mapped_column(String(120))
    phase: Mapped[str] = mapped_column(String(80), default="Foundation")
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    start_date: Mapped[date | None] = mapped_column(nullable=True)
    end_date: Mapped[date | None] = mapped_column(nullable=True)

    items = relationship("WorkoutPlanItem", back_populates="plan", cascade="all, delete-orphan")


class WorkoutPlanItem(Base):
    __tablename__ = "workout_plan_items"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    workout_plan_id: Mapped[int] = mapped_column(ForeignKey("workout_plans.id"), index=True)
    day_name: Mapped[str] = mapped_column(String(20), index=True)
    workout_title: Mapped[str] = mapped_column(String(120))
    focus_area: Mapped[str] = mapped_column(String(80), default="Full Body")
    order_index: Mapped[int] = mapped_column(Integer, default=1)

    plan = relationship("WorkoutPlan", back_populates="items")
    exercises = relationship("WorkoutExercise", back_populates="plan_item", cascade="all, delete-orphan")


class WorkoutExercise(Base):
    __tablename__ = "workout_exercises"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    workout_plan_item_id: Mapped[int] = mapped_column(ForeignKey("workout_plan_items.id"), index=True)
    exercise_id: Mapped[int] = mapped_column(ForeignKey("exercises.id"), index=True)
    sets: Mapped[int] = mapped_column(Integer, default=3)
    reps: Mapped[str] = mapped_column(String(40), default="8-12")
    order_index: Mapped[int] = mapped_column(Integer, default=1)

    plan_item = relationship("WorkoutPlanItem", back_populates="exercises")
    exercise = relationship("Exercise")