import os
import google.generativeai as genai

from dotenv import load_dotenv

load_dotenv()

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

model = genai.GenerativeModel(
    "gemini-2.5-flash"
)


def generate_compatibility(
    profile,
    listing
):

    prompt = f"""

Given the tenant profile:

{profile}

Room Listing:

{listing}

Return ONLY JSON

{{
"score":90,
"explanation":"..."
}}

"""

    response = model.generate_content(prompt)

    return response.text