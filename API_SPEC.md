# QR Generator API Specification

## Base URL
- Backend: http://localhost:8000
- Frontend: http://localhost:3000

## Tech Stack
- **Frontend:** Next.js 14/15 (App Router), Tailwind CSS, Lucide React (Icons)
- **Backend:** Python 3.10+, FastAPI, Segno (QR Library), Uvicorn (Server)

## Endpoints

### 1. Generate QR Code
- **Method:** POST
- **Path:** `/api/generate`
- **Request Body:**
```json
{
  "url": "[https://example.com](https://example.com)"
}
