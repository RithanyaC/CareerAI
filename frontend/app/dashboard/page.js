"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Sidebar from '../components/Sidebar';
import {
    BriefcaseIcon,
    AcademicCapIcon,
    LightBulbIcon,
    ArrowRightIcon,
    CheckCircleIcon
} from '@heroicons/react/24/solid';
import { motion, AnimatePresence } from 'framer-motion';

export default function Dashboard() {
    const [skills, setSkills] = useState('');
    const [areaOfInterest, setAreaOfInterest] = useState('');
    const [department, setDepartment] = useState('');
    const [year, setYear] = useState('');
    const [recommendation, setRecommendation] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [savingPath, setSavingPath] = useState(false);
    const router = useRouter();

    const departments = [
        "Computer Science & Engineering (CSE)",
        "Artificial Intelligence & Data Science (AI & DS)",
        "Artificial Intelligence & Machine Learning (AI & ML)",
        "Information Technology (IT)",
        "Computer Science & Design (CSD)",
        "Electronics & Communication Engineering (ECE)",
        "Electrical & Electronics Engineering (EEE)",
        "Electronics & Instrumentation Engineering (EIE)",
        "Civil Engineering (CIVIL)",
        "Mechanical Engineering (MECH)"
    ];

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            router.push('/login');
        }
    }, [router]);

    const handlePredict = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setRecommendation(null);

        const token = localStorage.getItem('token');
        if (!token) {
            router.push('/login');
            return;
        }

        try {
            const response = await axios.post(
                'http://localhost:5000/api/career/predict',
                { skills, areaOfInterest, department, year },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setRecommendation(response.data);
        } catch (err) {
            console.error(err);
            if (err.response?.status === 401) {
                localStorage.removeItem('token');
                router.push('/login');
            } else {
                setError('Failed to get recommendation. Ensure backend is running.');
            }
        } finally {
            setLoading(false);
        }
    };

    const addToCareerPath = async (roleData, type) => {
        setSavingPath(true);
        try {
            const token = localStorage.getItem('token');
            await axios.post('http://localhost:5000/api/career/path', {
                roleTitle: roleData.role,
                skills: type === 'skills' ? skills : areaOfInterest,
                roadmap: roleData.roadmap,
                status: 'In Progress'
            }, { headers: { Authorization: `Bearer ${token}` } });
            alert('Added to Career Path successfully!');
        } catch (err) {
            console.error(err);
            alert('Failed to add to career path');
        } finally {
            setSavingPath(false);
        }
    };

    const renderRecommendationCard = (data, type, title, icon, colorClass, bgClass) => {
        if (!data) return null;
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-2xl shadow-xl border p-8 relative overflow-hidden group hover:shadow-2xl transition-all duration-300 ${bgClass} ${colorClass}`}
            >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                    {icon}
                </div>
                <h3 className="text-lg font-bold uppercase tracking-wider opacity-70 mb-2">{title}</h3>
                <h2 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
                    {data.role}
                </h2>

                {data.missing_skills && data.missing_skills.length > 0 ? (
                    <div className="mb-6">
                        <h4 className="font-semibold text-slate-700 mb-2">Recommended Skills to Learn:</h4>
                        <div className="flex flex-wrap gap-2">
                            {data.missing_skills.map((skill, idx) => (
                                <span key={idx} className="px-2 py-1 bg-white/60 rounded text-sm font-medium text-slate-700 border border-slate-200">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ) : (
                    <p className="text-slate-600 mb-6 italic">Great match! You have most required skills.</p>
                )}

                <div className="flex gap-3 mt-4">
                    <button
                        onClick={() => addToCareerPath(data, type)}
                        disabled={savingPath}
                        className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-lg shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                        {savingPath ? (
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <CheckCircleIcon className="w-5 h-5" />
                        )}
                        Add to Career Path
                    </button>
                    {/* Could add a detailed view button logic here if needed */}
                </div>

                {/* Roadmap Preview - Simplified */}
                {data.roadmap && data.roadmap.length > 0 && (
                    <div className="mt-6 pt-6 border-t border-slate-200/50">
                        <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                            <MapIcon className="w-4 h-4" /> Learning Steps
                        </h4>
                        <ul className="space-y-3">
                            {data.roadmap.slice(0, 3).map((step, idx) => (
                                <li key={idx} className="text-sm text-slate-600 flex gap-2">
                                    <span className="font-bold text-slate-400">{step.step}.</span>
                                    <span>{step.action}</span>
                                </li>
                            ))}
                            {data.roadmap.length > 3 && (
                                <li className="text-xs text-slate-500 italic pl-5">
                                    + {data.roadmap.length - 3} more steps...
                                </li>
                            )}
                        </ul>
                    </div>
                )}
            </motion.div>
        );
    };

    return (
        <div className="flex min-h-screen">
            <Sidebar />

            <main className="flex-1 ml-64 p-8">
                <header className="mb-8 p-6 rounded-2xl bg-white/40 backdrop-blur-xl border border-white/50 shadow-sm">
                    <h1 className="text-3xl font-bold text-slate-900">Career Outlook Analysis</h1>
                    <p className="text-slate-600 mt-2">Get personalized career recommendations based on your profile.</p>
                </header>

                <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                    {/* Input Section */}
                    <div className="xl:col-span-4 space-y-6">
                        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 p-6">
                            <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                                <UserIcon className="w-6 h-6 text-blue-600" />
                                Your Profile
                            </h2>
                            <form onSubmit={handlePredict} className="space-y-5">
                                {/* Academic Details */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Year</label>
                                        <select
                                            value={year}
                                            onChange={(e) => setYear(e.target.value)}
                                            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-700"
                                            required
                                        >
                                            <option value="">Select</option>
                                            <option value="1">1st Year</option>
                                            <option value="2">2nd Year</option>
                                            <option value="3">3rd Year</option>
                                            <option value="4">4th Year</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Department</label>
                                        <select
                                            value={department}
                                            onChange={(e) => setDepartment(e.target.value)}
                                            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-700 text-sm"
                                            required
                                        >
                                            <option value="">Select Dept</option>
                                            {departments.map(d => (
                                                <option key={d} value={d}>{d}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Skills */}
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Current Skills
                                    </label>
                                    <textarea
                                        className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-700 placeholder-slate-400 min-h-[100px] bg-slate-50/50 resize-none text-sm"
                                        placeholder="e.g. Python, SQL, React..."
                                        value={skills}
                                        onChange={(e) => setSkills(e.target.value)}
                                        required
                                    />
                                </div>

                                {/* Area of Interest */}
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Area of Interest
                                    </label>
                                    <textarea
                                        className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none transition-all text-slate-700 placeholder-slate-400 min-h-[100px] bg-slate-50/50 resize-none text-sm"
                                        placeholder="e.g. Game Development, AI Research..."
                                        value={areaOfInterest}
                                        onChange={(e) => setAreaOfInterest(e.target.value)}
                                    />
                                    <p className="text-xs text-slate-500 mt-1">Optional: Get recommendations based on interest.</p>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 transition-all transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {loading ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            Analyzing...
                                        </>
                                    ) : (
                                        <>
                                            <LightBulbIcon className="w-5 h-5" />
                                            Generate Path
                                        </>
                                    )}
                                </button>
                            </form>
                            {error && (
                                <div className="mt-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                                    {error}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Results Section */}
                    <div className="xl:col-span-8">
                        <AnimatePresence mode='wait'>
                            {recommendation ? (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                                >
                                    {/* Skills Recommendation */}
                                    {recommendation.skills_recommendation ? (
                                        renderRecommendationCard(
                                            recommendation.skills_recommendation,
                                            'skills',
                                            'Skills Match',
                                            <BriefcaseIcon className="w-40 h-40 text-blue-600 transform -rotate-12" />,
                                            'border-blue-100',
                                            'bg-gradient-to-br from-white to-blue-50'
                                        )
                                    ) : (
                                        <div className="p-6 bg-white/50 rounded-xl border border-dashed border-slate-300 text-center text-slate-500">
                                            No skills-based recommendation found.
                                        </div>
                                    )}

                                    {/* Interest Recommendation */}
                                    {recommendation.interest_recommendation ? (
                                        renderRecommendationCard(
                                            recommendation.interest_recommendation,
                                            'interest',
                                            'Interest Match',
                                            <LightBulbIcon className="w-40 h-40 text-amber-500 transform rotate-12" />,
                                            'border-amber-100',
                                            'bg-gradient-to-br from-white to-amber-50'
                                        )
                                    ) : (
                                        areaOfInterest && (
                                            <div className="p-6 bg-white/50 rounded-xl border border-dashed border-slate-300 text-center text-slate-500">
                                                No interest-based recommendation found.
                                            </div>
                                        )
                                    )}
                                </motion.div>
                            ) : (
                                <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-slate-400 p-12 border-2 border-dashed border-slate-300 rounded-2xl bg-white/30 backdrop-blur-sm">
                                    <div className="bg-white p-6 rounded-full shadow-sm mb-6">
                                        <AcademicCapIcon className="w-20 h-20 text-slate-200" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-600">Ready to Guide You</h3>
                                    <p className="text-slate-500 mt-2 max-w-md text-center">
                                        Fill in your details, departments, and skills to get tailored career advice and learning roadmaps.
                                    </p>
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </main>
        </div>
    );
}

// Simple icons for component
function UserIcon(props) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
        </svg>
    );
}

function MapIcon(props) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path fillRule="evenodd" d="M8.161 2.58a1.875 1.875 0 011.678 0l4.993 2.498c.106.052.23.052.336 0l3.869-1.935A1.875 1.875 0 0121.75 4.82v12.485c0 .71-.401 1.36-1.037 1.677l-4.875 2.437a1.875 1.875 0 01-1.676 0l-4.994-2.497a.375.375 0 00-.336 0l-3.868 1.935A1.875 1.875 0 012.25 19.18V6.695c0-.71.401-1.36 1.036-1.677l4.875-2.437zM9 6a.75.75 0 01.75.75V15a.75.75 0 01-1.5 0V6.75A.75.75 0 019 6zm6.75 3a.75.75 0 01.75.75v8.25a.75.75 0 01-1.5 0V9.75a.75.75 0 01.75-.75z" clipRule="evenodd" />
        </svg>
    )
}
