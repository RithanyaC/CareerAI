"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Sidebar from '../components/Sidebar';
import {
    BriefcaseIcon,
    TrashIcon,
    MapIcon,
    AcademicCapIcon,
    CheckCircleIcon
} from '@heroicons/react/24/solid';
import { motion, AnimatePresence } from 'framer-motion';

export default function CareerPath() {
    const [paths, setPaths] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const router = useRouter();

    useEffect(() => {
        const fetchPaths = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                router.push('/login');
                return;
            }

            try {
                const response = await axios.get('http://localhost:5000/api/career/path', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setPaths(response.data);
            } catch (err) {
                console.error(err);
                if (err.response?.status === 401) {
                    localStorage.removeItem('token');
                    router.push('/login');
                } else {
                    setError('Failed to load career paths.');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchPaths();
    }, [router]);

    const handleDelete = async (id) => {
        if (!confirm("Are you sure you want to remove this career path?")) return;

        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:5000/api/career/path/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setPaths(paths.filter(p => p.id !== id));
        } catch (err) {
            console.error(err);
            alert("Failed to delete path");
        }
    };

    return (
        <div className="flex min-h-screen">
            <Sidebar />

            <main className="flex-1 ml-64 p-8">
                <header className="mb-8 p-6 rounded-2xl bg-white/40 backdrop-blur-xl border border-white/50 shadow-sm flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Your Career Paths</h1>
                        <p className="text-slate-600 mt-2">Track your progress and learning roadmaps.</p>
                    </div>
                </header>

                {error && (
                    <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 mb-6">
                        {error}
                    </div>
                )}

                {loading ? (
                    <div className="flex justify-center p-12">
                        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {paths.length === 0 ? (
                            <div className="col-span-full py-12 text-center bg-white/50 rounded-2xl border border-dashed border-slate-300">
                                <MapIcon className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                                <h3 className="text-xl font-bold text-slate-600">No Career Paths Saved</h3>
                                <p className="text-slate-500 mt-2">Generate recommendations in the Dashboard and add them here!</p>
                            </div>
                        ) : (
                            <AnimatePresence>
                                {paths.map((path) => (
                                    <motion.div
                                        key={path.id}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="bg-white/90 backdrop-blur rounded-2xl shadow-lg border border-white/50 overflow-hidden group"
                                    >
                                        <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white flex justify-between items-start">
                                            <div>
                                                <div className="flex items-center gap-2 mb-2">
                                                    <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wide rounded-full">
                                                        {path.status}
                                                    </span>
                                                    <span className="text-xs text-slate-400">
                                                        Added usually {new Date(path.createdAt).toLocaleDateString()}
                                                    </span>
                                                </div>
                                                <h2 className="text-2xl font-bold text-slate-800">
                                                    {path.roleTitle}
                                                </h2>
                                            </div>
                                            <button
                                                onClick={() => handleDelete(path.id)}
                                                className="p-2 text-slate-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50"
                                                title="Remove path"
                                            >
                                                <TrashIcon className="w-5 h-5" />
                                            </button>
                                        </div>

                                        <div className="p-6 space-y-6">
                                            {/* Skills Context */}
                                            <div>
                                                <h4 className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5 mb-2">
                                                    <AcademicCapIcon className="w-4 h-4" /> Based on Skills
                                                </h4>
                                                <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-100">
                                                    {path.skills}
                                                </p>
                                            </div>

                                            {/* Roadmap */}
                                            {path.roadmap && path.roadmap.length > 0 && (
                                                <div>
                                                    <h4 className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5 mb-3">
                                                        <MapIcon className="w-4 h-4" /> Roadmap
                                                    </h4>
                                                    <div className="relative border-l-2 border-blue-100 pl-4 space-y-4 ml-1">
                                                        {path.roadmap.map((step, idx) => (
                                                            <div key={idx} className="relative">
                                                                <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-blue-400 ring-4 ring-white" />
                                                                <h5 className="text-sm font-bold text-slate-800">
                                                                    {step.skill}
                                                                </h5>
                                                                <p className="text-xs text-slate-600 mt-0.5">
                                                                    {step.action}
                                                                </p>
                                                                {step.resource && (
                                                                    <a
                                                                        href={step.resource}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        className="text-xs text-blue-500 hover:underline mt-1 block flex items-center gap-1"
                                                                    >
                                                                        {step.resource_text || "View Learning Resource"}
                                                                        <span className="text-[10px]">↗</span>
                                                                    </a>
                                                                )}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}
