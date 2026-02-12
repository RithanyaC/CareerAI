const axios = require('axios');

async function testGapAnalysis() {
    try {
        console.log("Testing Gap Analysis...");
        const response = await axios.post('http://localhost:5001/gap-analysis', {
            role: 'Software Engineer',
            skills: 'Java'
        });

        console.log("Response:", JSON.stringify(response.data, null, 2));

        const resource = response.data.roadmap[0].resource;
        if (resource.startsWith('https://www.google.com')) {
            console.log("SUCCESS: Resource URL is valid.");
        } else {
            console.log("FAILURE: Resource URL is invalid:", resource);
        }
    } catch (error) {
        console.error("Error:", error.message);
    }
}

testGapAnalysis();
