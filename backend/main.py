from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware

# Simple interview engine
class InterviewEngine:
    def __init__(self):
        self.questions = {
    "Technical": [
        "Explain a challenging technical problem you solved and how you approached it.",
        "Describe your experience with coding languages and frameworks you’ve worked on.",
        "How do you debug a complex system or application?",
        "Explain a project where you optimized performance or efficiency.",
        "How do you stay updated with emerging technologies in your field?"
    ],
    "HR": [
        "Describe your experience with recruitment and hiring processes.",
        "How do you manage employee conflicts and improve team dynamics?",
        "What strategies do you use for employee engagement and retention?",
        "How do you stay compliant with labor laws and HR regulations?",
        "Give an example of a successful HR initiative you implemented."
    ],
    "Management": [
        "Describe your experience leading a team and managing projects.",
        "How do you handle deadlines and ensure team productivity?",
        "Explain a time when you had to resolve a conflict within your team.",
        "How do you motivate employees to achieve company goals?",
        "What methods do you use for strategic planning and decision-making?"
    ]
}

    def get_question(self, department):
        return self.questions.get(department, ["No questions"])[0]

    def generate_ai_question(self, department, history):
        all_questions = self.questions.get(department, [])
        for q in all_questions:
            if q not in history:
                return q
        return "No more questions"

app = FastAPI()
engine = InterviewEngine()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/ping")
def ping():
    return {"message": "pong"}

@app.post("/start")
def start_interview(data: dict = Body(...)):
    department = data.get("department")
    question = engine.get_question(department)
    return {"question": question}

@app.post("/next")
def next_question(data: dict = Body(...)):
    department = data.get("department")
    history = data.get("history", [])
    question = engine.generate_ai_question(department, history)
    return {"question": question}