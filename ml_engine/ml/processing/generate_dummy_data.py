import pandas as pd
import random
import os

def generate_data():
    base_path = "d:/career_recommendation/data"
    if not os.path.exists(base_path):
        os.makedirs(base_path)

    # 1. Generate Synthetic Resume Data
    # Categories and associated skills/keywords
    categories = {
        # 1. Computer Science & Engineering (CSE)
        'Software Engineer': ['Python', 'Java', 'C++', 'Data Structures', 'Algorithms', 'System Design', 'Git', 'SQL'],
        'Full Stack Developer': ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'REST APIs', 'Git'],
        'Data Scientist': ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'SQL', 'Statistics', 'Data Visualization', 'Machine Learning'],
        'DevOps Engineer': ['Linux', 'Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Jenkins', 'Terraform', 'Scripting'],
        'Cloud Architect': ['AWS', 'Azure', 'GCP', 'Networking', 'Security', 'Virtualization', 'Microservices', 'System Design'],
        'Cyber Security Analyst': ['Network Security', 'Ethical Hacking', 'Firewalls', 'SIEM', 'Cryptography', 'Linux', 'Risk Assessment'],
        'Database Administrator': ['SQL', 'Oracle', 'PostgreSQL', 'Performance Tuning', 'Backup & Recovery', 'Database Design', 'Shell Scripting'],
        'QA Automation Engineer': ['Selenium', 'Java', 'Python', 'TestNG', 'JUnit', 'Jenkins', 'Git', 'API Testing'],
        'Mobile App Developer': ['Android', 'iOS', 'Flutter', 'React Native', 'Kotlin', 'Swift', 'Dart', 'Firebase'],
        'Blockchain Developer': ['Solidity', 'Ethereum', 'Smart Contracts', 'Web3.js', 'Cryptography', 'Distributed Ledger', 'Go'],
        'Game Developer': ['Unity', 'C#', 'Unreal Engine', 'C++', '3D Math', 'Physics Engines', 'Graphics Programming'],

        # 2. Artificial Intelligence & Data Science (AI & DS)
        'AI Engineer': ['Python', 'TensorFlow', 'PyTorch', 'Deep Learning', 'NLP', 'Computer Vision', 'Mathematics', 'Model Deployment'],
        'Machine Learning Engineer': ['Python', 'Scikit-learn', 'TensorFlow', 'Feature Engineering', 'Model Evaluation', 'SQL', 'Data Pipelines'],
        'Data Analyst': ['Excel', 'SQL', 'Tableau', 'Power BI', 'Python', 'Statistics', 'Data Cleaning', 'Reporting'],
        'Big Data Engineer': ['Hadoop', 'Spark', 'Hive', 'Kafka', 'Scala', 'Python', 'NoSQL', 'ETL'],
        'Business Intelligence Developer': ['Power BI', 'Tableau', 'SQL', 'DAX', 'Data Warehousing', 'ETL', 'Data Modeling'],
        'NLP Specialist': ['Python', 'NLTK', 'Spacy', 'BERT', 'Transformers', 'Linguistics', 'Deep Learning'],
        'Computer Vision Engineer': ['OpenCV', 'Python', 'Deep Learning', 'CNN', 'Image Processing', 'TensorFlow'],
        'AI Research Scientist': ['Mathematics', 'Research', 'Algorithms', 'Deep Learning', 'Python', 'Publications', 'Experimentation'],
        'Data Architect': ['Data Modeling', 'Database Design', 'SQL', 'NoSQL', 'Cloud Storage', 'Data Governance', 'ETL'],
        'Statistician': ['R', 'SAS', 'Python', 'Statistics', 'Probability', 'Hypothesis Testing', 'Data Analysis'],

        # 3. Artificial Intelligence & Machine Learning (AI & ML) - (Shared roles with AI & DS but can have nuances)
        'Robotics Engineer': ['ROS', 'C++', 'Python', 'Control Systems', 'Computer Vision', 'Sensors', 'Motion Planning'],
        'Reinforcement Learning Engineer': ['Python', 'TensorFlow', 'PyTorch', 'Reinforcement Learning', 'Mathematics', 'Algorithms'],
        'AI Ethics Compliance Officer': ['AI Ethics', 'Policy', 'Regulations', 'Bias Mitigation', 'Risk Assessment', 'Legal compliance'],
        'Smart Systems Architect': ['IoT', 'AI', 'Cloud', 'System Design', 'Sensors', 'Data Analytics', 'Integration'],
        'Cognitive Systems Engineer': ['Cognitive Computing', 'AI', 'Human-Computer Interaction', 'Psychology', 'Design'],

        # 4. Information Technology (IT)
        'IT Consultant': ['Business Analysis', 'Project Management', 'IT Strategy', 'Communication', 'Technical Writing'],
        'Network Engineer': ['CCNA', 'Routing', 'Switching', 'Firewalls', 'TCP/IP', 'VPN', 'Network Troubleshooting'],
        'System Administrator': ['Linux', 'Windows Server', 'Active Directory', 'Scripting', 'Virtualization', 'Monitoring'],
        'IT Support Specialist': ['Troubleshooting', 'Hardware', 'Software', 'Customer Service', 'Windows', 'MacOS'],
        'Cyber Security Specialist': ['Security Tools', 'Incident Response', 'Vulnerability Assessment', 'Network Security', 'Compliance'],
        'Cloud Support Engineer': ['AWS', 'Azure', 'Linux', 'Troubleshooting', 'Networking', 'Scripting'],
        'Enterprise Architect': ['TOGAF', 'System Design', 'Business Alignment', 'Integration', 'Cloud'],
        'IT Project Manager': ['PMP', 'Agile', 'Scrum', 'Risk Management', 'Communication', 'Budgeting'],
        'Solutions Architect': ['Solution Design', 'Cloud', 'Integration', 'Requirements Analysis', 'Presentation'],
        'Technical Product Manager': ['Product Management', 'Agile', 'User Stories', 'Roadmapping', 'Technical Background'],

        # 5. Computer Science & Design (CSD)
        'UI/UX Designer': ['Figma', 'Adobe XD', 'Sketch', 'Prototyping', 'Wireframing', 'User Research', 'HTML/CSS'],
        'Frontend Developer (Design Focus)': ['HTML', 'CSS', 'JavaScript', 'React', 'Animation', 'Responsive Design'],
        'Product Designer': ['Product Thinking', 'Design Systems', 'Prototyping', 'User Testing', 'Visual Design'],
        'Interaction Designer': ['Interaction Design', 'Animation', 'Prototyping', 'User Flow', 'Usability Testing'],
        'Information Architect': ['Sitemaps', 'User Flow', 'Taxonomy', 'Wireframing', 'Research'],
        'Visual Designer': ['Photoshop', 'Illustrator', 'Typography', 'Color Theory', 'Layout', 'Branding'],
        'Game Designer': ['Game Mechanics', 'Level Design', 'Storytelling', 'Unity', 'User Experience'],
        'Augmented Reality Developer': ['Unity', 'ARKit', 'ARCore', 'C#', '3D Modeling', 'Computer Vision'],
        'Virtual Reality Developer': ['Unity', 'Unreal Engine', 'C#', 'C++', '3D Math', 'VR Interaction'],
        'Creative Technologist': ['Coding', 'Design', 'Electronics', 'Prototyping', 'Art', 'Innovation'],

        # 6. Electronics & Communication Engineering (ECE)
        'Embedded Systems Engineer': ['C', 'C++', 'Microcontrollers', 'RTOS', 'Embedded Linux', 'Device Drivers', 'Debugging'],
        'VLSI Design Engineer': ['Verilog', 'VHDL', 'SystemVerilog', 'FPGA', 'ASIC', 'Digital Design', 'CMOS'],
        'IoT Engineer': ['Arduino', 'Raspberry Pi', 'Sensors', 'MQTT', 'Python', 'Networking', 'Cloud IoT'],
        'Telecommunications Engineer': ['Wireless Communication', 'Networking', 'Fiber Optics', 'Signal Processing', '5G/4G'],
        'Signal Processing Engineer': ['DSP', 'MATLAB', 'Python', 'Digital Filters', 'Fourier Transform', 'Image Processing'],
        'RF Engineer': ['Antenna Design', 'Microwave Engineering', 'Electromagnetics', 'Spectrum Analyzers', 'RF Circuit Design'],
        'PCB Design Engineer': ['Altium', 'Eagle', 'KiCad', 'Schematic Capture', 'PCB Layout', 'Signal Integrity'],
        'Network Architect': ['Network Design', 'Routing Protocols', 'Cloud Networking', 'Security', 'Capacity Planning'],
        'Hardware Engineer': ['Circuit Design', 'Testing', 'Oscilloscopes', 'Soldering', 'Troubleshooting', 'Analog Electronics'],
        'Robotics Systems Engineer': ['Control Systems', 'Sensors', 'Actuators', 'Embedded Systems', 'ROS', 'C++'],

        # 7. Electrical & Electronics Engineering (EEE)
        'Electrical Engineer': ['Circuit Analysis', 'Power Systems', 'Electrical Machines', 'MATLAB', 'Simulink', 'AutoCAD Electrical'],
        'Power Systems Engineer': ['Load Flow', 'Short Circuit Analysis', 'Protection Coordination', 'ETAP', 'Power Quality'],
        'Control Systems Engineer': ['PLC', 'SCADA', 'DCS', 'Control Theory', 'PID', 'Automation'],
        'Renewable Energy Engineer': ['Solar Energy', 'Wind Energy', 'Energy Storage', 'Power Electronics', 'Grid Integration'],
        'Electrical Design Engineer': ['Lighting Design', 'Cable Sizing', 'Earthing', 'Panel Design', 'AutoCAD'],
        'Power Electronics Engineer': ['Inverters', 'Converters', 'Motor Drives', 'PCB Design', 'Simulation', 'Testing'],
        'Energy Auditor': ['Energy Conservation', 'HVAC', 'Lighting', 'Energy Efficiency', 'Auditing Standards'],
        'Substation Engineer': ['High Voltage', 'Switchgear', 'Transformers', 'Protection Relays', 'Maintenance'],
        'Electric Vehicle Engineer': ['Battery Management Systems', 'Electric Motors', 'Powertrain', 'Charging Infrastructure'],
        'Test & Commissioning Engineer': ['Testing', 'Commissioning', 'Troubleshooting', 'Safety Standards', 'Documentation'],

        # 8. Electronics & Instrumentation Engineering (EIE)
        'Instrumentation Engineer': ['Sensors', 'Transducers', 'PID Controllers', 'Calibration', 'PLC', 'DCS'],
        'Automation Engineer': ['PLC Programming', 'SCADA', 'HMI', 'Industrial Automation', 'Robotics'],
        'Process Control Engineer': ['Process Dynamics', 'Feedback Control', 'Simulation', 'Loop Tuning', 'Safety Systems'],
        'Biomedical Engineer': ['Medical Imaging', 'Biomedical Sensors', 'Signal Processing', 'Medical Devices', 'Anatomy'],
        'Avionics Engineer': ['Aircraft Systems', 'Navigation', 'Communication', 'Embedded Systems', 'Safety Critical Systems'],
        'Metrology Engineer': ['Measurement Systems', 'Calibration', 'Uncertainty Analysis', 'Quality Control', 'Standards'],
        'Piping & Instrumentation Engineer': ['P&ID', 'Piping Design', 'Valve Selection', 'Instrumentation Standards'],
        'System Integration Engineer': ['Hardware Integration', 'Software Integration', 'Testing', 'Troubleshooting', 'Interface Design'],
        'Quality Assurance Engineer': ['Quality Standards', 'ISO', 'Auditing', 'Process Improvement', 'Statistical Analysis'],
        'Field Service Engineer': ['Installation', 'Maintenance', 'Repair', 'Customer Support', 'Troubleshooting'],

        # 9. Civil Engineering (CIVIL)
        'Civil Engineer': ['AutoCAD', 'Structural Analysis', 'Construction Management', 'Surveying', 'Concrete Technology'],
        'Structural Engineer': ['STAAD.Pro', 'ETABS', 'SAP2000', 'Structural Design', 'Steel Structures', 'RCC'],
        'Geotechnical Engineer': ['Soil Mechanics', 'Foundation Design', 'Slope Stability', 'Site Investigation', 'Testing'],
        'Transportation Engineer': ['Traffic Engineering', 'Highway Design', 'Pavement Design', 'Transportation Planning', 'GIS'],
        'Environmental Engineer': ['Water Treatment', 'Wastewater Management', 'Air Pollution Control', 'EIA', 'Sustainability'],
        'Construction Manager': ['Project Management', 'Estimation', 'Cost Control', 'Scheduling', 'Safety Management'],
        'Surveyor': ['Total Station', 'GPS', 'GIS', 'Topographic Surveying', 'Mapping'],
        'Quantity Surveyor': ['Estimation', 'Cost Analysis', 'Contracts', 'Bill of Quantities', 'Tendering'],
        'Water Resources Engineer': ['Hydrology', 'Hydraulics', 'Flood Management', 'Dam Design', 'HEC-RAS'],
        'Urban Planner': ['Land Use Planning', 'Zoning', 'GIS', 'Public Policy', 'Urban Design'],

        # 10. Mechanical Engineering (MECH)
        'Mechanical Engineer': ['SolidWorks', 'AutoCAD', 'Thermodynamics', 'Fluid Mechanics', 'Strength of Materials'],
        'Design Engineer': ['CATIA', 'NX', 'Creo', 'GD&T', 'Product Design', 'Prototyping'],
        'Thermal Engineer': ['Heat Transfer', 'HVAC', 'CFD', 'Ansys Fluent', 'Cooling Systems'],
        'Manufacturing Engineer': ['CNC Programming', 'CAM', 'Manufacturing Processes', 'Lean Manufacturing', 'Six Sigma'],
        'Automotive Engineer': ['Internal Combustion Engines', 'Vehicle Dynamics', 'Electric Vehicles', 'Automotive Systems'],
        'Industrial Engineer': ['Operations Research', 'Supply Chain', 'Logistics', 'Process Optimization', 'Ergonomics'],
        'Maintenance Engineer': ['Preventive Maintenance', 'Condition Monitoring', 'Troubleshooting', 'Reliability', 'CMMS'],
        'Robotics Engineer (Mech)': ['Kinematics', 'Dynamics', 'Mechatronics', 'Actuators', 'Mechanical Design'],
        'Piping Design Engineer': ['PDMS', 'SP3D', 'Pipe Stress Analysis', 'Isometrics', 'ASME Codes'],
        'Aerospace Engineer': ['Aerodynamics', 'Propulsion', 'Flight Mechanics', 'Aircraft Structures', 'Composite Materials'],
    }
    
    data = []
    for category, skills in categories.items():
        for _ in range(50):  # Generate 50 samples per category
            # Create a somewhat random resume text
            # Ensure we don't try to sample more skills than available
            min_skills = min(3, len(skills))
            k = random.randint(min_skills, len(skills))
            selected_skills = random.sample(skills, k=k)
            resume_text = f"Experienced {category} with skills in {', '.join(selected_skills)}. Looking for opportunities."
            data.append({'Category': category, 'Resume': resume_text})
            
    df_resume = pd.DataFrame(data)
    resume_path = os.path.join(base_path, "UpdatedResumeDataSet.csv")
    df_resume.to_csv(resume_path, index=False)
    print(f"Generated synthetic resume data at: {resume_path}")
    
    # 2. Generate Job Roles Skills Data (for Gap Analysis)
    # This maps roles to their REQUIRED skills
    job_roles_data = []
    for role, skills in categories.items():
        # Ideally, job requirements might be slightly more comprehensive than what a single resume has
        job_roles_data.append({'Role': role, 'Required_Skills': ', '.join(skills)})
        
    df_jobs = pd.DataFrame(job_roles_data)
    jobs_path = os.path.join(base_path, "job_skills.csv")
    df_jobs.to_csv(jobs_path, index=False)
    print(f"Generated job skills data at: {jobs_path}")

if __name__ == "__main__":
    generate_data()
