import json
import random
import requests
class InterviewEngine:
    
    def __init__(self):
        self.history = []

    def get_question(self, department):
        return random.choice(questions[department])

    def generate_ai_question(self, department, history):
        prompt = f"""
        You are a professional interviewer.
        Department: {department}
        Previous conversation: {history}
        Ask next interview question.
        """

        response = requests.post(
            "http://localhost:11434/api/generate",
            json={
                "model": "llama3",
                "prompt": prompt,
                "stream": False
            }
        )

        return response.json()["response"]