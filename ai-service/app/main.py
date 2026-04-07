from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from textblob import TextBlob
import re

app = FastAPI(title="OCEP AI Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class ReflectionRequest(BaseModel):
    text: str

class ReflectionResponse(BaseModel):
    sentiment_score: float
    sentiment_label: str
    burnout_risk: bool
    suggestions: list[str]

BURNOUT_KEYWORDS = [
    "exhausted", "overwhelmed", "can't focus", "cannot focus", "give up",
    "hopeless", "tired", "burnout", "burnt out", "stressed", "anxious",
    "failing", "failed", "worthless", "useless", "hate studying",
    "no motivation", "lost motivation", "too hard", "impossible"
]

@app.get("/")
def root():
    return {"status": "OCEP AI Service running"}

@app.post("/analyze-reflection", response_model=ReflectionResponse)
def analyze_reflection(req: ReflectionRequest):
    text = req.text.strip()
    blob = TextBlob(text)
    
    # Polarity: -1 to 1 → normalize to 0–1
    polarity = blob.sentiment.polarity
    sentiment_score = round((polarity + 1) / 2, 4)
    
    if sentiment_score >= 0.65:
        sentiment_label = "positive"
    elif sentiment_score <= 0.35:
        sentiment_label = "negative"
    else:
        sentiment_label = "neutral"
    
    text_lower = text.lower()
    burnout_matches = [kw for kw in BURNOUT_KEYWORDS if kw in text_lower]
    burnout_risk = len(burnout_matches) >= 2 or sentiment_score < 0.25
    
    suggestions = []
    if burnout_risk:
        suggestions.append("Consider taking a short break and revisiting your goals.")
        suggestions.append("Break your current tasks into smaller, more manageable steps.")
        suggestions.append("Try a 25-minute Pomodoro session followed by a 5-minute break.")
    elif sentiment_label == "neutral":
        suggestions.append("Keep up your current momentum — consistency is key.")
        suggestions.append("Try reflecting more frequently to stay in tune with your progress.")
    else:
        suggestions.append("Great attitude! Channel this energy into tackling your hardest tasks first.")
        suggestions.append("Consider helping peers — teaching reinforces your own learning.")
    
    return ReflectionResponse(
        sentiment_score=sentiment_score,
        sentiment_label=sentiment_label,
        burnout_risk=burnout_risk,
        suggestions=suggestions
    )

@app.get("/health")
def health():
    return {"status": "ok"}
