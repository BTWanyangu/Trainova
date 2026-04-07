from sqlalchemy import ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.database import Base


class WorkoutPlanItem(Base):
    __tablename__ = "workout_plan_items"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), index=True)
    day_code: Mapped[str] = mapped_column(String(10), default="Mon")
    day_name: Mapped[str] = mapped_column(String(30), default="Monday")
    split_name: Mapped[str] = mapped_column(String(60), default="Push Day")
    muscle_group: Mapped[str] = mapped_column(String(120))
    exercise_name: Mapped[str] = mapped_column(String(120))
    body_part: Mapped[str] = mapped_column(String(80))
    sets: Mapped[int] = mapped_column(Integer)
    reps: Mapped[str] = mapped_column(String(30))
    rest: Mapped[str] = mapped_column(String(30))
    note: Mapped[str] = mapped_column(Text, default="")
    order_index: Mapped[int] = mapped_column(Integer, default=1)

    user = relationship("User", back_populates="workouts")


class Exercise(Base):
    __tablename__ = "exercises"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    name: Mapped[str] = mapped_column(String(120))
    muscle: Mapped[str] = mapped_column(String(80))
    equipment: Mapped[str] = mapped_column(String(80))
    level: Mapped[str] = mapped_column(String(40))
    image_url: Mapped[str] = mapped_column(Text)
    description: Mapped[str] = mapped_column(Text)
