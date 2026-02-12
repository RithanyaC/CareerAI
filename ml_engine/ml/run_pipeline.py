import os
import sys

# Add the backend directory to the system path
sys.path.append(os.path.dirname(__file__))

from processing import generate_dummy_data
from processing import clean_data
from processing import extract_features
# from training import train_model

def run_pipeline():
    print("Starting ML Pipeline...")
    
    print("\n[Step 0] Generating Synthetic Data...")
    generate_dummy_data.generate_data()
    
    print("\n[Step 1] Cleaning Data...")
    clean_data.clean_data()
    
    print("\n[Step 2] Extracting Features...")
    extract_features.extract_features()
    
    print("\n[Step 3] Training Model...")
    from training import train_model
    train_model.train_model()
    
    print("\nPipeline Complete!")

if __name__ == "__main__":
    run_pipeline()
