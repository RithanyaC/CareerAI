const express = require('express');
const router = express.Router();
const axios = require('axios');

const auth = require('../middleware/auth');

// Protect the route with auth middleware
router.post('/roadmap', auth, async (req, res) => {
    try {
        const mlServiceUrl = process.env.ML_SERVICE_URL || 'http://localhost:5001';
        const { role } = req.body;

        if (!role) {
            return res.status(400).json({ error: 'Role is required' });
        }

        const response = await axios.post(`${mlServiceUrl}/generate-roadmap`, { role });
        res.json(response.data);

    } catch (error) {
        console.error('Error fetching roadmap:', error.message);
        res.status(500).json({ error: 'Failed to generate roadmap' });
    }
});

router.post('/predict', auth, async (req, res) => {
    try {
        const mlServiceUrl = process.env.ML_SERVICE_URL || 'http://localhost:5001';
        const { skills, areaOfInterest, department, year } = req.body;

        // 1. Get Prediction from ML Service
        // We send both skills and interests (areaOfInterest) to the ML service
        const predResponse = await axios.post(`${mlServiceUrl}/predict`, {
            skills,
            interests: areaOfInterest,
            department,
            year
        });

        const { skills_recommendation, interest_recommendation } = predResponse.data;

        // 2. Get Gap Analysis & Roadmap for the SKILLS recommendation (primary)
        let skillsGap = { missing_skills: [], roadmap: [] };
        if (skills_recommendation) {
            try {
                const gapResponse = await axios.post(`${mlServiceUrl}/gap-analysis`, {
                    role: skills_recommendation,
                    skills
                });
                skillsGap = gapResponse.data;
            } catch (err) {
                console.error("Gap analysis failed for skills:", err.message);
            }
        }

        // 3. Get Gap Analysis & Roadmap for the INTEREST recommendation (secondary)
        let interestGap = { missing_skills: [], roadmap: [] };
        if (interest_recommendation && interest_recommendation !== skills_recommendation) {
            try {
                const gapResponse = await axios.post(`${mlServiceUrl}/gap-analysis`, {
                    role: interest_recommendation,
                    skills // We still compare against current skills
                });
                interestGap = gapResponse.data;
            } catch (err) {
                console.error("Gap analysis failed for interests:", err.message);
            }
        }

        // 4. Save to History
        if (req.user) {
            const History = require('../models/History');
            await History.create({
                userId: req.user.id,
                skills,
                areaOfInterest,
                department,
                year,
                recommendedRole: skills_recommendation,
                interestRecommendation: interest_recommendation
            });
        }

        res.json({
            skills_recommendation: skills_recommendation ? {
                role: skills_recommendation,
                ...skillsGap
            } : null,
            interest_recommendation: interest_recommendation ? {
                role: interest_recommendation,
                ...interestGap
            } : null
        });

    } catch (error) {
        console.error('Error connecting to ML Service:', error.message);
        res.status(500).json({ error: 'Failed to get recommendation from ML service' });
    }
});

// Career Path Routes
router.post('/path', auth, async (req, res) => {
    try {
        const { CareerPath } = require('../models');
        const { roleTitle, skills, roadmap, status } = req.body;

        const newPath = await CareerPath.create({
            userId: req.user.id,
            roleTitle,
            skills,
            roadmap,
            status
        });

        res.json(newPath);
    } catch (error) {
        console.error('Error saving career path:', error);
        res.status(500).json({ error: 'Failed to save career path' });
    }
});

router.get('/path', auth, async (req, res) => {
    try {
        const { CareerPath } = require('../models');
        const paths = await CareerPath.findAll({
            where: { userId: req.user.id },
            order: [['createdAt', 'DESC']]
        });
        res.json(paths);
    } catch (error) {
        console.error('Error fetching career paths:', error);
        res.status(500).json({ error: 'Failed to fetch career paths' });
    }
});

router.delete('/path/:id', auth, async (req, res) => {
    try {
        const { CareerPath } = require('../models');
        const result = await CareerPath.destroy({
            where: {
                id: req.params.id,
                userId: req.user.id
            }
        });

        if (result) {
            res.json({ message: 'Career path deleted' });
        } else {
            res.status(404).json({ error: 'Career path not found' });
        }
    } catch (error) {
        console.error('Error deleting career path:', error);
        res.status(500).json({ error: 'Failed to delete career path' });
    }
});

router.get('/history', auth, async (req, res) => {
    try {
        const History = require('../models/History');
        const history = await History.findAll({
            where: { userId: req.user.id },
            order: [['createdAt', 'DESC']]
        });
        res.json(history);
    } catch (error) {
        console.error('Error fetching history:', error);
        res.status(500).json({ error: 'Failed to fetch history' });
    }
});

module.exports = router;
