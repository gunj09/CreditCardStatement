"""Pydantic schemas for request/response validation"""
from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import date

class Transaction(BaseModel):
    """Transaction model"""
    merchant: str
    amount: float
    date: date
    category: Optional[str] = None

class StatementData(BaseModel):
    """Parsed statement data model"""
    card_last_four: str
    billing_cycle_start: date
    billing_cycle_end: date
    due_date: date
    total_amount: float
    transactions: List[Transaction]

class TrendData(BaseModel):
    """Spending trend data model"""
    monthly_trends: List[dict]
    average_spending: float
    highest_month: str
    category_breakdown: dict

class AlertData(BaseModel):
    """Alert data model"""
    email: EmailStr
    card_last_four: str
    due_date: date
    amount: float
