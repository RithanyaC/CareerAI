from app import predict, app, load_models, rf_model
import json
import traceback

print("--- Starting Debug ---")

# Ensure models are loaded (though app.py loads them globally)
if not rf_model:
    print("rf_model is None initially.")
    # Try reloading
    try:
         pass # load_models called in app.py
    except:
         pass

with app.test_request_context('/predict', method='POST', json={
    "skills": "Python, SQL, Data Analysis", 
    "department": "CSE", 
    "year": "3",
    "interests": "Web Development"
}):
    try:
        print("Calling predict()...")
        res = predict()
        print("Result:")
        print(res.get_data(as_text=True))
    except Exception as e:
        print(f"Error: {e}")
        traceback.print_exc()

print("--- End Debug ---")
