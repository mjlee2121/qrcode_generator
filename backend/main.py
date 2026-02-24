from fastapi import FastAPI, HTTPException, Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import segno
import io

app = FastAPI()

# Configure CORS to allow requests from http://localhost:3000 with all methods and headers
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],  # Allow all HTTP methods, including OPTIONS
    allow_headers=["*"],  # Allow all headers
)

class QRRequest(BaseModel):
    url: str

@app.post("/api/generate")
async def generate_qr(request: QRRequest):
    if not request.url or not isinstance(request.url, str):
        raise HTTPException(status_code=400, detail="Invalid url input.")
    try:
        qr = segno.make(request.url)
        buffered = io.BytesIO()
        qr.save(buffered, kind='png', scale=10)
        img_bytes = buffered.getvalue()
        return Response(content=img_bytes, media_type="image/png")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))