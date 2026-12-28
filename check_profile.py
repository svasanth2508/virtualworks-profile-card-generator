"""Checks the Profile Card API using all cases in test_inputs.json."""
import json
import sys
import urllib.error
import urllib.request
from pathlib import Path

BASE = "http://127.0.0.1:5000"
if "--base" in sys.argv:
    BASE = sys.argv[sys.argv.index("--base") + 1].rstrip("/")
CASES = json.loads(Path(__file__).with_name("test_inputs.json").read_text(encoding="utf-8"))
passed = failed = 0

def check(name, ok, detail=""):
    global passed, failed
    if ok:
        passed += 1
        print(f"PASS  {name}")
    else:
        failed += 1
        print(f"FAIL  {name}: {detail}")

def send(body):
    request = urllib.request.Request(
        BASE + "/profile",
        data=json.dumps(body).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=15) as response:
            return response.status, json.loads(response.read())
    except urllib.error.HTTPError as error:
        return error.code, json.loads(error.read())

for case in CASES:
    status, data = send(case["body"])
    check(case["case"], status == case["expect"], f"expected {case['expect']}, got {status}: {data}")
print(f"\n{passed} passed, {failed} failed")
sys.exit(1 if failed else 0)
