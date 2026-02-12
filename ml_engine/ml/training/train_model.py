import joblib
import os
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score, classification_report
# import xgboost as xgb 

def train_model():
    model_path = "d:/career_recommendation/ml_engine/ml/models"
    vectors_path = os.path.join(model_path, "vectors.pkl")
    labels_path = os.path.join(model_path, "labels.pkl")
    
    if not os.path.exists(vectors_path) or not os.path.exists(labels_path):
        print("Processed data not found. Please run extract_features.py first.")
        return

    print("Loading data...")
    X = joblib.load(vectors_path)
    y = joblib.load(labels_path)
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Train Random Forest
    print("Training Random Forest...")
    rf = RandomForestClassifier(n_estimators=100, random_state=42)
    rf.fit(X_train, y_train)
    
    preds = rf.predict(X_test)
    print("Accuracy:", accuracy_score(y_test, preds))
    print(classification_report(y_test, preds))
    
    joblib.dump(rf, os.path.join(model_path, "rf_model.pkl"))
    
    # Train KNN
    print("Training KNN...")
    knn = KNeighborsClassifier(n_neighbors=5)
    knn.fit(X_train, y_train)
    joblib.dump(knn, os.path.join(model_path, "knn_model.pkl"))
    
    print("Training complete. Models saved.")

if __name__ == "__main__":
    train_model()
