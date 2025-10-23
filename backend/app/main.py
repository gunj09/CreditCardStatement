"""FastAPI application entry point"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import parse, trend, alert

app = FastAPI(
    title="Credit Card Statement Parser API",
    description="API for parsing credit card statements and analyzing spending patterns",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure appropriately for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(parse.router, prefix="/api", tags=["parse"])
app.include_router(trend.router, prefix="/api", tags=["trend"])
app.include_router(alert.router, prefix="/api", tags=["alert"])

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
