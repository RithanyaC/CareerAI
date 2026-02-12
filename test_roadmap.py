import requests
import json

url = "http://127.0.0.1:5001/generate-roadmap"
payload = {
    "role": "Data Scientist"
}
headers = {
    "Content-Type": "application/json"
}

try:
    response = requests.post(url, headers=headers, data=json.dumps(payload))
    print(f"Status Code: {response.status_code}")
    if response.status_code == 200:
        print("Response JSON:")
        print(json.dumps(response.json(), indent=2))
    else:
        print("Error:", response.text)
except Exception as e:
    print(f"Request failed: {e}")
