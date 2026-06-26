from fastapi import APIRouter, Depends, Query
from typing import Optional
from ..services.dashboard import dashboard_service
from ..core.security import get_current_user

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])

@router.get("/stats")
async def get_stats(
    fakultas: Optional[str] = None, 
    current_user: dict = Depends(get_current_user)
):
    return await dashboard_service.get_stats(fakultas)

@router.get("/charts")
async def get_charts(current_user: dict = Depends(get_current_user)):
    return await dashboard_service.get_chart_data()

@router.get("/reviews")
async def get_reviews(
    fakultas: Optional[str] = None,
    skip: int = 0,
    limit: int = 10,
    current_user: dict = Depends(get_current_user)
):
    return await dashboard_service.get_raw_data(fakultas, skip, limit)

@router.get("/faculties")
async def get_faculties(current_user: dict = Depends(get_current_user)):
    """Mendapatkan daftar fakultas unik untuk filter."""
    from ..db import db
    faculties = await db.ulasankampus.group_by(by=['namaTempat'])
    return [f['namaTempat'] for f in faculties]
