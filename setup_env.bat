@echo off
echo Setting up Career Guidance System Environment...

:: Create virtual environment
python -m venv venv
call venv\Scripts\activate

:: Install dependencies
echo Installing dependencies...
pip install -r backend\requirements.txt

echo Setup Complete!
echo.
echo Please copy the dataset files to the "data" folder.
echo Then run: python backend\ml\run_pipeline.py
pause
