from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import os

app = Flask(__name__)
CORS(app)

@app.route('/predict', methods=['POST'])
def predict():
    # MOCK IMPLEMENTATION due to environment issues with ML libraries
    try:
        data = request.json
        skills = data.get('skills', '').lower()
        interests = data.get('interests', '').lower()
        department = data.get('department', '')
        year = data.get('year', '')
        
        response = {}
        
        # Mock logic based on keywords
        if 'python' in skills or 'data' in skills:
            response['skills_recommendation'] = 'Data Scientist'
        elif 'web' in skills or 'javascript' in skills or 'html' in skills:
            response['skills_recommendation'] = 'Web Developer'
        elif 'java' in skills:
            response['skills_recommendation'] = 'Software Engineer'
        else:
            response['skills_recommendation'] = 'Software Engineer'
            
        if 'design' in interests:
            response['interest_recommendation'] = 'UI/UX Designer'
        elif 'security' in interests:
            response['interest_recommendation'] = 'Cybersecurity Analyst'
        elif 'web' in interests:
            response['interest_recommendation'] = 'Web Developer'
        elif 'game' in interests:
            response['interest_recommendation'] = 'Game Developer'
        else:
            response['interest_recommendation'] = 'Project Manager'
            
        return jsonify(response)
    except Exception as e:
        print(f"Error in mock predict: {e}")
        return jsonify({"error": "Internal Server Error"}), 500

@app.route('/gap-analysis', methods=['POST'])
def gap_analysis():
    data = request.json
    target_role = data.get('role')
    user_skills_str = data.get('skills', '').lower()
    
    # Simple set-based comparison
    user_skills = set([s.strip() for s in user_skills_str.split(',') if s.strip()])
    
    # Load job skills data
    jobs_path = "d:/career_recommendation/data/job_skills.csv"
    if os.path.exists(jobs_path):
        df = pd.read_csv(jobs_path)
        # Filter for the role
        role_data = df[df['Role'] == target_role]
        
        if not role_data.empty:
            req_skills_str = role_data.iloc[0]['Required_Skills'].lower()
            required_skills = set([s.strip() for s in req_skills_str.split(',') if s.strip()])
            
            missing_skills = list(required_skills - user_skills)
            
            # Simple roadmap generation
            roadmap = []
            for i, skill in enumerate(missing_skills):
                # Ensure skill is a string before calling title()
                skill_name = str(skill).title()
                # Generate a Google Search URL (more reliable than direct platform links)
                import urllib.parse
                search_query = f"Learn {skill_name} free course"
                encoded_query = urllib.parse.quote_plus(search_query)
                resource_url = f"https://www.google.com/search?q={encoded_query}"
                
                roadmap.append({
                    "step": i + 1,
                    "skill": skill_name,
                    "action": f"Learn the fundamentals of {skill_name}",
                    "resource": resource_url,
                    "resource_text": f"Find free {skill_name} courses"
                })
                
                print(f"Generated resource URL: {resource_url}")
                
            return jsonify({
                "missing_skills": missing_skills,
                "roadmap": roadmap
            })
            

    # Fallback if role not found in CSV
    return jsonify({
        "missing_skills": ["General Skills"], 
        "roadmap": [
            {"step": 1, "skill": "General", "action": "Research this role", "resource": "https://www.google.com/search?q=career+guide", "resource_text": "Search on Google"}
        ]
    }), 200

@app.route('/generate-roadmap', methods=['POST'])
def generate_roadmap():
    try:
        data = request.json
        role = data.get('role', '').strip()
        
        if not role:
            return jsonify({"error": "Role is required"}), 400
            
        # 1. Get skills for the role
        required_skills = []
        jobs_path = "d:/career_recommendation/data/job_skills.csv"
        
        if os.path.exists(jobs_path):
            df = pd.read_csv(jobs_path)
            # Case-insensitive match
            role_data = df[df['Role'].str.lower() == role.lower()]
            
            if not role_data.empty:
                req_skills_str = role_data.iloc[0]['Required_Skills']
                required_skills = [s.strip() for s in req_skills_str.split(',') if s.strip()]
        
        # Fallback if no skills found or file missing
        if not required_skills:
            # Mock skills if not found in CSV for demonstration
            if "developer" in role.lower():
                required_skills = ["HTML", "CSS", "JavaScript", "React", "Node.js", "SQL", "Git"]
            elif "data" in role.lower():
                required_skills = ["Python", "SQL", "Pandas", "Machine Learning", "Statistics", "Data Visualization"]
            else:
                required_skills = ["Communication", "Project Management", "Leadership", "Analysis"]

        # 2. Divide into weeks (e.g., 2 skills per week)
        weeks = []
        skills_per_week = 2
        import urllib.parse
        
        total_weeks = (len(required_skills) + skills_per_week - 1) // skills_per_week
        
        for i in range(total_weeks):
            week_num = i + 1
            start_idx = i * skills_per_week
            end_idx = min((i + 1) * skills_per_week, len(required_skills))
            week_skills_list = required_skills[start_idx:end_idx]
            
            week_data = {
                "week": week_num,
                "goal": f"Master {', '.join(week_skills_list)}",
                "skills": []
            }
            
            for skill in week_skills_list:
                skill_name = str(skill).title()
                search_query = f"Learn {skill_name} free course"
                encoded_query = urllib.parse.quote_plus(search_query)
                resource_url = f"https://www.google.com/search?q={encoded_query}"
                
                week_data["skills"].append({
                    "name": skill_name,
                    "action": f"Learn {skill_name} fundamentals",
                    "resource": resource_url,
                    "resource_text": f"Find {skill_name} tutorials"
                })
            
            weeks.append(week_data)
            
        return jsonify({
            "role": role,
            "weeks": weeks
        })

    except Exception as e:
        print(f"Error generating roadmap: {e}")
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    # Use debug=False to avoid reloader issues
    app.run(port=5001, debug=False)
