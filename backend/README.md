# Credit Card Statement Parser - Backend

This is a Python FastAPI backend for the Credit Card Statement Parser application.

## Project Structure

\`\`\`
backend/
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI application entry point
│   ├── routes/
│   │   ├── __init__.py
│   │   ├── parse.py         # PDF parsing routes
│   │   ├── trend.py         # Spending trend analysis routes
│   │   └── alert.py         # Email alert routes
│   ├── services/
│   │   ├── __init__.py
│   │   ├── pdf_parser.py    # PDF extraction logic
│   │   ├── trend_analyzer.py # Trend computation logic
│   │   └── email_service.py  # Email notification logic
│   └── models/
│       ├── __init__.py
│       └── schemas.py        # Pydantic models for request/response
├── requirements.txt
├── .env.example
└── README.md
\`\`\`

## API Routes

### POST /api/parse
Parse a credit card PDF statement and extract key details.

**Request:**
- `file`: PDF file (multipart/form-data)

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "card_last_four": "4242",
    "billing_cycle_start": "2024-03-01",
    "billing_cycle_end": "2024-03-31",
    "due_date": "2024-04-15",
    "total_amount": 15906.00,
    "transactions": [...]
  }
}
\`\`\`

### GET /api/trend
Get spending trend analysis for a given period.

**Query Parameters:**
- `months`: Number of months to analyze (default: 6)
- `card_id`: Card identifier (optional)

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "monthly_trends": [...],
    "average_spending": 2651.00,
    "highest_month": "March",
    "category_breakdown": {...}
  }
}
\`\`\`

### POST /api/alert
Send a payment due email alert.

**Request:**
\`\`\`json
{
  "email": "user@example.com",
  "card_last_four": "4242",
  "due_date": "2024-04-15",
  "amount": 15906.00
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "message": "Alert email sent successfully"
}
\`\`\`

## Setup Instructions

1. Create a virtual environment:
   \`\`\`bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   pip install -r requirements.txt
   \`\`\`

3. Create a `.env` file based on `.env.example`:
   \`\`\`bash
   cp .env.example .env
   \`\`\`

4. Run the development server:
   \`\`\`bash
   uvicorn app.main:app --reload
   \`\`\`

The API will be available at `http://localhost:8000`

## Environment Variables

- `DATABASE_URL`: Database connection string
- `SMTP_SERVER`: Email server address
- `SMTP_PORT`: Email server port
- `SMTP_USERNAME`: Email account username
- `SMTP_PASSWORD`: Email account password
- `SENDER_EMAIL`: Email address to send alerts from

## Technologies

- **FastAPI**: Modern web framework for building APIs
- **PyPDF2**: PDF parsing and text extraction
- **SQLAlchemy**: ORM for database operations
- **Pydantic**: Data validation and serialization
- **python-dotenv**: Environment variable management
