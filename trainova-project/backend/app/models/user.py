from sqlalchemy import Float, Integer, String, Boolean
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.database import Base


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    full_name: Mapped[str] = mapped_column(String(120))
    email: Mapped[str] = mapped_column(String(120), unique=True, index=True)
    password_hash: Mapped[str] = mapped_column(String(255))
    age: Mapped[int] = mapped_column(Integer, default=28)
    gender: Mapped[str] = mapped_column(String(20), default="Male")
    height_cm: Mapped[float] = mapped_column(Float, default=178)
    weight_kg: Mapped[float] = mapped_column(Float, default=75.5)
    membership: Mapped[str] = mapped_column(String(40), default="Premium User")
    next_billing_date: Mapped[str] = mapped_column(String(40), default="April 7, 2026")
    streak_days: Mapped[int] = mapped_column(Integer, default=7)
    total_workouts: Mapped[int] = mapped_column(Integer, default=48)
    readiness_status: Mapped[str] = mapped_column(String(40), default="Good")
    weekly_completed: Mapped[int] = mapped_column(Integer, default=3)
    weekly_target: Mapped[int] = mapped_column(Integer, default=4)
    bench_current: Mapped[float] = mapped_column(Float, default=95)
    bench_starting: Mapped[float] = mapped_column(Float, default=80)
    strength_gain_percent: Mapped[int] = mapped_column(Integer, default=18)
    is_trainer: Mapped[bool] = mapped_column(Boolean, default=False)

    workouts = relationship("WorkoutPlanItem", back_populates="user", cascade="all, delete-orphan")
    recommendations = relationship("Recommendation", back_populates="user", cascade="all, delete-orphan")
    analyses = relationship("FormAnalysis", back_populates="user", cascade="all, delete-orphan")
