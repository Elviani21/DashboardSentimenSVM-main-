from fastapi import APIRouter, Depends
from ..models.sentiment import SentimentRequest, SentimentResponse
from ..services.ai_engine import ai_engine
from ..core.security import get_current_user

router = APIRouter(prefix="/api/sandbox", tags=["sandbox"])

@router.post("/predict", response_model=SentimentResponse)
async def predict_sentiment(req: SentimentRequest, current_user: dict = Depends(get_current_user)):
    cleaned_text = ai_engine.preprocess_text(req.text)
    prediction = ai_engine.predict(req.text)
    
    return {
        "text": req.text,
        "cleaned_text": cleaned_text,
        "sentiment": prediction
    }
