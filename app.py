"""Profile Card Generator — Flask API."""
import os
from flask import Flask, jsonify, request

MAX_NAME = 60
MAX_BIO = 280
MAX_URL = 500

app = Flask(__name__, static_folder="static", static_url_path="/static")

@app.get("/")
def home():
    return app.send_static_file("index.html")

def validate(data):
    """Return (clean_profile, errors); values are never HTML-escaped here."""
    if not isinstance(data, dict):
        return None, {"form": "Send the profile as a JSON object."}

    errors, profile = {}, {}
    rules = {
        "name": (MAX_NAME, "Name"),
        "bio": (MAX_BIO, "Bio"),
        "image_url": (MAX_URL, "Image URL"),
    }
    for field, (limit, label) in rules.items():
        value = data.get(field)
        if not isinstance(value, str):
            errors[field] = f"{label} is required."
            continue
        value = value.strip()
        if not value:
            errors[field] = f"{label} is required."
        elif len(value) > limit:
            errors[field] = f"{label} must be {limit} characters or fewer."
        elif field == "image_url" and not value.startswith("https://"):
            errors[field] = "Use an image address that starts with https://."
        else:
            profile[field] = value

    return profile, errors

@app.post("/profile")
def create_profile():
    data = request.get_json(silent=True)
    profile, errors = validate(data)
    if errors:
        return jsonify({"errors": errors}), 400
    return jsonify(profile), 200

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=int(os.environ.get("PORT", "5000")), debug=False)
