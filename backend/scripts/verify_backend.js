const axios = require('axios');

const API_URL = 'http://localhost:5000/api';
const AUTH_URL = 'http://localhost:5000/api/auth';

const fs = require('fs');
const path = require('path');

const LOG_FILE = path.join(__dirname, 'verification.log');
// Clear log file
if (fs.existsSync(LOG_FILE)) fs.unlinkSync(LOG_FILE);

function log(msg) {
    console.log(msg);
    fs.appendFileSync(LOG_FILE, (typeof msg === 'object' ? JSON.stringify(msg, null, 2) : msg) + '\n');
}

async function verifyBackend() {
    try {
        log('--- Starting Backend Verification ---');

        // 1. Register/Login User
        const timestamp = Date.now();
        const email = `testuser_${timestamp}@kongu.edu`;
        const password = 'password123';
        const username = `Test User ${timestamp}`;

        log(`1. Registering user: ${email}`);
        let token;
        try {
            await axios.post(`${AUTH_URL}/register`, { username, email, password, role: 'student' });
            log('   Registration successful.');
        } catch (e) {
            log('   Registration failed. Details:');
            if (e.response) {
                log('   Status: ' + e.response.status);
                log('   Data: ' + JSON.stringify(e.response.data));
            } else {
                log('   Error: ' + e.message);
            }
        }

        log('2. Logging in...');
        const loginRes = await axios.post(`${AUTH_URL}/login`, { email, password });
        token = loginRes.data.token;
        log('   Login successful. Token received.');

        const config = { headers: { Authorization: `Bearer ${token}` } };

        // 3. Test Prediction (Dual)
        log('3. Testing /career/predict (Dual Recommendations)...');
        const predictPayload = {
            skills: 'Python, SQL, Data Analysis',
            areaOfInterest: 'Web Development',
            department: 'CSE',
            year: '3'
        };
        const predictRes = await axios.post(`${API_URL}/career/predict`, predictPayload, config);
        log('   Prediction Response: ' + JSON.stringify(predictRes.data, null, 2));

        if (predictRes.data.skills_recommendation && predictRes.data.interest_recommendation) {
            log('   ✅ Received both skills and interest recommendations.');
        } else {
            log('   ⚠️ Did NOT receive both recommendations.');
        }

        // 4. Save Career Path
        log('4. Testing POST /career/path...');
        const pathPayload = {
            roleTitle: predictRes.data.skills_recommendation?.role || 'Data Scientist',
            skills: 'Python, SQL',
            roadmap: [{ step: 1, skill: 'Advanced Python', action: 'Take a course' }],
            status: 'In Progress'
        };
        const savePathRes = await axios.post(`${API_URL}/career/path`, pathPayload, config);
        log('   Saved Path ID: ' + savePathRes.data.id);

        // 5. Get Career Paths
        log('5. Testing GET /career/path...');
        const getPathsRes = await axios.get(`${API_URL}/career/path`, config);
        log(`   Retrieved ${getPathsRes.data.length} paths.`);
        const savedPath = getPathsRes.data.find(p => p.id === savePathRes.data.id);
        if (savedPath) {
            log('   ✅ Saved path found in list.');
        } else {
            log('   ❌ Saved path NOT found in list.');
        }

        // 6. Get History
        log('6. Testing GET /history...'); // URL might be /career/history based on routes
        const historyRes = await axios.get(`${API_URL}/career/history`, config);
        log(`   Retrieved ${historyRes.data.length} history items.`);
        const latestHistory = historyRes.data[0];
        if (latestHistory && latestHistory.skills === predictPayload.skills) {
            log('   ✅ History verified.');
        } else {
            log('   ⚠️ Latest history might not match current test.');
        }

        // 7. Delete Career Path
        log(`7. Testing DELETE /career/path/${savedPath.id}...`);
        await axios.delete(`${API_URL}/career/path/${savedPath.id}`, config);
        log('   Delete successful.');

        const verifyDelete = await axios.get(`${API_URL}/career/path`, config);
        if (!verifyDelete.data.find(p => p.id === savedPath.id)) {
            log('   ✅ Path successfully removed from list.');
        } else {
            log('   ❌ Path still exists in list.');
        }

        log('--- Verification Completed Successfully ---');

    } catch (err) {
        log('❌ Verification Failed: ' + (err.message || 'Unknown error'));
        if (err.response) {
            log('   Status: ' + err.response.status);
            log('   Data: ' + JSON.stringify(err.response.data));
        } else {
            console.error(err); // Log to console to see stack trace if needed
        }
    }
}

verifyBackend();
