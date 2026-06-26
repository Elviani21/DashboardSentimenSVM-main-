from fastapi import APIRouter, HTTPException, Depends
from ..db import db
from ..core.security import hash_password, verify_password, create_access_token, get_current_user
from ..models.schemas import UserCreate, UserLogin, Token, UserResponse

router = APIRouter(prefix="/api/auth", tags=["auth"])

@router.post("/register", response_model=Token)
async def register(req: UserCreate):
    existing = await db.user.find_first(where={"username": req.username})
    if existing:
        raise HTTPException(status_code=400, detail="Username already exists")
    
    user = await db.user.create(
        data={
            "username": req.username,
            "passwordHash": hash_password(req.password),
            "role": "admin",
        }
    )
    token = create_access_token(user.id, user.username, user.role)
    return {"access_token": token, "token_type": "bearer"}

@router.post("/login", response_model=Token)
async def login(req: UserLogin):
    user = await db.user.find_first(where={"username": req.username})
    if not user or not verify_password(req.password, user.passwordHash):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    token = create_access_token(user.id, user.username, user.role)
    return {"access_token": token, "token_type": "bearer"}

@router.get("/me", response_model=UserResponse)
async def me(user: dict = Depends(get_current_user)):
    return user
