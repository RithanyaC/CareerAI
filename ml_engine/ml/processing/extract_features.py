import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.preprocessing import LabelEncoder
import joblib
import os

def extract_features():
    base_path = "d:/career_recommendation/data"
    model_path = "d:/career_recommendation/ml_engine/ml/models"
    input_path = os.path.join(base_path, "cleaned_resume_data.csv")
    
    if not os.path.exists(input_path):
        print(f"File not found: {input_path}. Please run clean_data.py first.")
        return

    print("Loading cleaned data...")
    df = pd.read_csv(input_path)
    
    # Label Encoding
    print("Encoding labels...")
    le = LabelEncoder()
    df['Category_Label'] = le.fit_transform(df['Category'])
    joblib.dump(le, os.path.join(model_path, "label_encoder.pkl"))
    
    # TF-IDF Vectorization
    print("Vectorizing text...")
    tfidf = TfidfVectorizer(max_features=5000, stop_words='english')
    tfidf.fit(df['cleaned_resume'])
    joblib.dump(tfidf, os.path.join(model_path, "tfidf_vectorizer.pkl"))
    
    vectors = tfidf.transform(df['cleaned_resume'])
    
    # Save processed data for training
    joblib.dump(vectors, os.path.join(model_path, "vectors.pkl"))
    joblib.dump(df['Category_Label'], os.path.join(model_path, "labels.pkl"))
    
    print("Feature extraction complete. Models saved.")

if __name__ == "__main__":
    extract_features()
