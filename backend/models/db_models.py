"""SQLAlchemy database models."""
from datetime import datetime, timezone

from sqlalchemy import Column, DateTime, Integer, String, Text
from sqlalchemy.orm import DeclarativeBase


class Base(DeclarativeBase):
    pass


class MeetingDB(Base):
    __tablename__ = "meetings"

    id = Column(String, primary_key=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    transcript_text = Column(Text, nullable=False)
    participant_count = Column(Integer, default=0)
    participants_json = Column(Text, default="[]")
    report_json = Column(Text, nullable=True)
    status = Column(String, default="pending")  # pending, analyzing, complete, error
    error_message = Column(Text, nullable=True)


class AnalysisDB(Base):
    __tablename__ = "analyses"

    id = Column(Integer, primary_key=True, autoincrement=True)
    meeting_id = Column(String, nullable=False, index=True)
    analyst_type = Column(String, nullable=False)
    status = Column(String, default="pending")
    result_json = Column(Text, nullable=True)
    started_at = Column(DateTime, nullable=True)
    completed_at = Column(DateTime, nullable=True)
    error_message = Column(Text, nullable=True)
