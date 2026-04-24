from typing import Any, Dict, List

# In-memory stores for POC only (no DB/Redis).
submissions: List[Dict[str, Any]] = []
payments: List[Dict[str, Any]] = []
otp_store: Dict[str, Dict[str, Any]] = {}
user_question_sets: Dict[str, List[Dict[str, Any]]] = {}
verified_sessions: Dict[str, Dict[str, str]] = {}
pending_signups: Dict[str, Dict[str, str]] = {}

