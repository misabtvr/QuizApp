import re
from typing import Dict, List


def get_mock_pdf_text() -> str:
    """Simulates PDF text extraction from a hardcoded source."""
    questions_block = "\n".join([f"Q{i}: Sample question number {i}?" for i in range(1, 51)])
    prompt_block = 'Prompt:\n"In exactly 25 words, tell us why you should win this prize."'
    return f"{questions_block}\n\n{prompt_block}"


def parse_questions_and_prompt(pdf_text: str) -> Dict[str, List[str] | str]:
    """Parses Q1..Q50 and final prompt from pseudo-PDF content."""
    question_pattern = re.compile(r"^Q(\d+):\s*(.+)$")
    prompt_pattern = re.compile(r'^Prompt:\s*"?(.+?)"?$')

    questions: List[str] = []
    prompt = ""

    for raw_line in pdf_text.splitlines():
        line = raw_line.strip()
        if not line:
            continue

        q_match = question_pattern.match(line)
        if q_match:
            questions.append(q_match.group(2).strip())
            continue

        p_match = prompt_pattern.match(line)
        if p_match:
            prompt = p_match.group(1).strip()

    return {"questions": questions[:50], "prompt": prompt}


def load_questions_and_prompt() -> Dict[str, List[str] | str]:
    pdf_text = get_mock_pdf_text()
    return parse_questions_and_prompt(pdf_text)

