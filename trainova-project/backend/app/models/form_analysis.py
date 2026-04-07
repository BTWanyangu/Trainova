from sqlalchemy import ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.database import Base


class FormAnalysis(Base):
    __tablename__ = "form_analyses"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), index=True)
    exercise_name: Mapped[str] = mapped_column(String(120))
    analyzed_at: Mapped[str] = mapped_column(String(40))
    score: Mapped[int] = mapped_column(Integer)
    good_note: Mapped[str] = mapped_column(Text)
    improve_note: Mapped[str] = mapped_column(Text)
    watch_note: Mapped[str] = mapped_column(Text)

    user = relationship("User", back_populates="analyses")
