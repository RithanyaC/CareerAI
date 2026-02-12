"use client";
import { useState } from 'react';
import axios from 'axios';
import { MagnifyingGlassIcon, BookOpenIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

export default function ResourcesPage() {
    const [role, setRole] = useState('');
    const [roadmap, setRoadmap] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!role.trim()) return;

        setLoading(true);
        setError('');
        setRoadmap(null);

        try {
            const token = localStorage.getItem('token');
            const response = await axios.post('http://localhost:5000/api/career/roadmap',
                { role },
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );
            setRoadmap(response.data);
        } catch (err) {
            console.error(err);
            setError('Failed to fetch roadmap. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                    Find Learning Resources
                </h1>
                <p className="text-slate-400 mt-2">
                    Enter a job role to generate a complete, week-by-week learning roadmap.
                </p>
            </header>

            {/* Search Section */}
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 backdrop-blur-sm shadow-xl">
                <form onSubmit={handleSearch} className="flex gap-4">
                    <div className="relative flex-1">
                        <MagnifyingGlassIcon className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                        <input
                            type="text"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            placeholder="e.g., Data Scientist, Frontend Developer, UX Designer"
                            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-3 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold py-3 px-8 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/25"
                    >
                        {loading ? 'Generating...' : 'Get Roadmap'}
                    </button>
                </form>
                {error && <p className="text-red-400 mt-3 text-sm">{error}</p>}
            </div>

            {/* Roadmap Display */}
            {roadmap && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <BookOpenIcon className="w-8 h-8 text-cyan-400" />
                        <h2 className="text-2xl font-bold text-white">
                            Learning Path for <span className="text-cyan-400">{roadmap.role}</span>
                        </h2>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {roadmap.weeks.map((week, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6 hover:bg-slate-800/50 transition-all group"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <span className="bg-cyan-500/10 text-cyan-400 text-xs font-bold px-3 py-1 rounded-full border border-cyan-500/20">
                                        WEEK {week.week}
                                    </span>
                                </div>

                                <h3 className="text-lg font-semibold text-white mb-4 group-hover:text-cyan-300 transition-colors">
                                    {week.goal}
                                </h3>

                                <div className="space-y-3">
                                    {week.skills.map((skill, idx) => (
                                        <div key={idx} className="bg-slate-900/50 rounded-xl p-3 border border-slate-700/30 hover:border-cyan-500/30 transition-colors">
                                            <div className="flex items-start gap-3">
                                                <CheckCircleIcon className="w-5 h-5 text-cyan-500/50 mt-0.5 flex-shrink-0" />
                                                <div>
                                                    <p className="text-slate-300 text-sm font-medium">{skill.name}</p>
                                                    <a
                                                        href={skill.resource}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-xs text-blue-400 hover:text-blue-300 mt-1 inline-block transition-colors underline decoration-blue-400/30 hover:decoration-blue-400"
                                                    >
                                                        {skill.resource_text}
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            )}
        </div>
    );
}
