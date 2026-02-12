import pandas as pd
import re
import os

def clean_text(text):
    text = re.sub('http\S+\s*', ' ', text)  # remove URLs
    text = re.sub('RT|cc', ' ', text)  # remove RT and cc
    text = re.sub('#\S+', '', text)  # remove hashtags
    text = re.sub('@\S+', '  ', text)  # remove mentions
    text = re.sub('[%s]' % re.escape("""!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~"""), ' ', text)  # remove punctuations
    text = re.sub(r'[^\x00-\x7f]',r' ', text) 
    text = re.sub('\s+', ' ', text)  # remove extra whitespace
    return text.lower()

def clean_data():
    base_path = "d:/career_recommendation/data"
    resume_path = os.path.join(base_path, "UpdatedResumeDataSet.csv")
    
    if not os.path.exists(resume_path):
        print(f"File not found: {resume_path}")
        return

    print("Loading Resume Dataset...")
    df = pd.read_csv(resume_path)
    
    print("Cleaning Resume Data...")
    df['cleaned_resume'] = df['Resume'].apply(lambda x: clean_text(x))
    
    output_path = os.path.join(base_path, "cleaned_resume_data.csv")
    df.to_csv(output_path, index=False)
    print(f"Cleaned data saved to {output_path}")

if __name__ == "__main__":
    clean_data()
