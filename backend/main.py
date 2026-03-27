from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware


class InterviewEngine:
    def __init__(self):
        self.questions = {
            "Technical": [
                {
                    "question": "Explain a challenging technical problem you solved and how you approached it.",
                    "suggestions": [                          
                        "I broke it into smaller sub-problems",
                        "I used debugging tools and logs",
                        "I collaborated with the team",
                        "I researched and applied a design pattern",
                    ]
                },
                {
                    "question": "Describe your experience with coding languages and frameworks you've worked on.",
                    "suggestions": []                         
                },
                {
                    "question": "How do you debug a complex system or application?",
                    "suggestions": [                          
                        "I use logs and breakpoints systematically",
                        "I isolate components and test individually",
                        "I reproduce the issue in a test environment",
                        "I review recent code changes first",
                    ]
                },
                {
                    "question": "Explain a project where you optimized performance or efficiency.",
                    "suggestions": []                         
                },
                {
                    "question": "How do you stay updated with emerging technologies in your field?",
                    "suggestions": []                        
                },
            ],
            "HR": [
                {
                    "question": "Describe your experience with recruitment and hiring processes.",
                    "suggestions": []                         
                },
                {
                    "question": "How do you manage employee conflicts and improve team dynamics?",
                    "suggestions": [                          
                        "I mediate and facilitate open discussions",
                        "I address issues early before they escalate",
                        "I use 1-on-1 sessions to understand concerns",
                        "I focus on finding common ground",
                    ]
                },
                {
                    "question": "What strategies do you use for employee engagement and retention?",
                    "suggestions": []                         
                },
                {
                    "question": "How do you stay compliant with labor laws and HR regulations?",
                    "suggestions": []                         
                },
                {
                    "question": "Give an example of a successful HR initiative you implemented.",
                    "suggestions": [                          
                        "I launched a mentorship program",
                        "I redesigned the onboarding process",
                        "I introduced an employee wellness program",
                        "I implemented a performance review system",
                    ]
                },
            ],
            "Management": [
                {
                    "question": "Describe your experience leading a team and managing projects.",
                    "suggestions": []                         
                },
                {
                    "question": "How do you handle deadlines and ensure team productivity?",
                    "suggestions": [                          
                        "I break tasks into milestones with owners",
                        "I use project management tools like Jira",
                        "I identify blockers early and resolve them",
                        "I hold daily standups to track progress",
                    ]
                },
                {
                    "question": "Explain a time when you had to resolve a conflict within your team.",
                    "suggestions": []                         
                },
                {
                    "question": "How do you motivate employees to achieve company goals?",
                    "suggestions": [                          
                        "I align individual goals with company vision",
                        "I celebrate wins and recognize contributions",
                        "I provide growth and learning opportunities",
                        "I lead by example and stay transparent",
                    ]
                },
                {
                    "question": "What methods do you use for strategic planning and decision-making?",
                    "suggestions": []                         
                },
            ],
        }

    def get_question(self, department):
        items = self.questions.get(department, [])
        if not items:
            return {"question": "No questions available", "suggestions": []}
        return items[0]

    def generate_ai_question(self, department, history):
        items = self.questions.get(department, [])
        asked = set(history)
        for item in items:
            if item["question"] not in asked:
                return item
        return {"question": "No more questions", "suggestions": []}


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
    item = engine.get_question(department)
    return {"question": item["question"], "suggestions": item["suggestions"]}


@app.post("/next")
def next_question(data: dict = Body(...)):
    department = data.get("department")
    history = data.get("history", [])
    item = engine.generate_ai_question(department, history)
    return {"question": item["question"], "suggestions": item["suggestions"]}