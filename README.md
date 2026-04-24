# Competition Platform POC (Mobile + Backend)

This POC implements:

- FastAPI backend with in-memory storage only
- React Native (Expo) mobile frontend
- 50 quiz questions parsed from simulated PDF content
- Exact 25-word creative response validation (frontend + backend)
- Dummy payment endpoint
- AI evaluation endpoint using OpenAI API with deterministic scoring (`temperature=0`)

## Project Structure

```text
Quizapp/
  backend/
    main.py
    pdf_parser.py
    ai_engine.py
    storage.py
    requirements.txt
  frontend/
    App.js
    app.json
    package.json
    screens/
    components/
    services/
```

## Backend Setup (FastAPI)

1. Open terminal:
   ```bash
   cd /home/misab.k@dc.thinkpalm.info/Projects/Training/Quizapp/backend
   ```
2. Create and activate virtual environment:
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. (Optional, for real AI evaluation) set OpenAI key:
   ```bash
   export OPENAI_API_KEY="your_key_here"
   ```
5. Run API:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

Backend URL: `http://127.0.0.1:8000`

## Frontend Setup (React Native / Expo)

1. Open new terminal:
   ```bash
   cd /home/misab.k@dc.thinkpalm.info/Projects/Training/Quizapp/frontend
   ```
2. Install packages:
   ```bash
   npm install
   ```
3. Start Expo:
   ```bash
   npm run start
   ```
4. Open in Expo Go (Android/iOS) or web.

> If testing on physical device, update API base URL in `frontend/services/api.js` to your machine LAN IP.

## API Endpoints

### `GET /questions`

Response example:

```json
{
  "count": 50,
  "questions": [
    { "id": "Q1", "text": "Sample question number 1?" }
  ],
  "prompt": "In exactly 25 words, tell us why you should win this prize."
}
```

### `POST /submit`

Request example:

```json
{
  "user_id": "user-demo-001",
  "quiz_answers": {
    "Q1": "AI is intelligence in machines",
    "Q2": "ML is a subset of AI"
  },
  "submission_text": "I combine empathy technical depth resilient execution and bold innovation to create measurable impact inspire communities solve hard problems and maximize this opportunity responsibly."
}
```

Response example:

```json
{
  "message": "Submission saved",
  "submission_id": "uuid-value"
}
```

### `POST /pay`

Request:

```json
{
  "user_id": "user-demo-001"
}
```

Response:

```json
{
  "status": "success",
  "message": "Dummy payment completed"
}
```

### `POST /evaluate`

Request:

```json
{
  "submission_text": "I combine empathy technical depth resilient execution and bold innovation to create measurable impact inspire communities solve hard problems and maximize this opportunity responsibly."
}
```

Response:

```json
{
  "score": {
    "relevance": 8,
    "creativity": 8,
    "clarity": 7,
    "impact": 8,
    "total": 31
  }
}
```

## Notes

- No database and no Redis are used.
- In-memory stores are in `backend/storage.py`:
  - `submissions = []`
  - `payments = []`
- If OpenAI key is missing, backend returns fallback score with a note.
