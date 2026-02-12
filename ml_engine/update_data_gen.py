import os
import re

def update_categories():
    roles_file_path = "d:/career_recommendation/ml_engine/user_roles.txt"
    target_file_path = "d:/career_recommendation/ml_engine/ml/processing/generate_dummy_data.py"
    
    # 1. Parse user_roles.txt
    new_categories = {}
    with open(roles_file_path, 'r', encoding='utf-8') as f:
        for line in f:
            line = line.strip()
            if not line or ':' not in line:
                continue
            
            parts = line.split(':', 1)
            role = parts[0].strip()
            skills_str = parts[1].strip()
            
            # Split skills by comma and clean up
            skills = [s.strip() for s in skills_str.split(',') if s.strip()]
            new_categories[role] = skills
            
    # 2. Read target file
    with open(target_file_path, 'r', encoding='utf-8') as f:
        content = f.read()
        
    # 3. Construct new categories string
    # We want to replace the existing categories = { ... } block
    # We'll try to find the start and end of the dictionary
    
    # Generate the dictionary string representation
    dict_str = "categories = {\n"
    for role, skills in new_categories.items():
        skills_formatted = "', '".join(skills)
        dict_str += f"        '{role}': ['{skills_formatted}'],\n"
    dict_str += "    }"
    
    # Regex to replace the categories dictionary
    # It looks for categories = { ... }
    # We assume standard formatting from the view_file output we saw earlier
    pattern = r"categories = \{.*?\}"
    
    # The original file has:
    #     categories = {
    #         'Data Science': [...],
    #         ...
    #     }
    # We need to be careful with the regex to capture the full block across multiple lines.
    
    # Let's try a simpler approach: splitting the file content
    start_marker = "categories = {"
    end_marker = "}"
    
    start_idx = content.find(start_marker)
    if start_idx == -1:
        print("Could not find 'categories = {' in the file")
        return

    # Find the closing brace for the dictionary. 
    # Since it's indented, we look for the closing brace that matches the indentation or context.
    # In the provided file, it ends with "    }" before "data = []"
    
    # We can scan forward from start_idx checking for balanced braces, 
    # or just look for the specific formatting we saw.
    # The file content showed:
    # 19:     }
    # 20:     
    # 21:     data = []
    
    # So we look for the first "    }" followed by newline and potentially white space then "data = []"
    # Actually, counting braces is safer.
    
    open_braces = 0
    end_idx = -1
    for i in range(start_idx, len(content)):
        if content[i] == '{':
            open_braces += 1
        elif content[i] == '}':
            open_braces -= 1
            if open_braces == 0:
                end_idx = i + 1
                break
                
    if end_idx == -1:
        print("Could not identify the end of the dictionary")
        return
        
    new_content = content[:start_idx] + dict_str + content[end_idx:]
    
    with open(target_file_path, 'w', encoding='utf-8') as f:
        f.write(new_content)
        
    print(f"Successfully updated {target_file_path} with {len(new_categories)} roles.")

if __name__ == "__main__":
    update_categories()
