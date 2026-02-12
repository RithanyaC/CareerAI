"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Sidebar from '../components/Sidebar';
import {
    ClockIcon,
    CalendarIcon,
    BriefcaseIcon,
    LightBulbIcon
} from '@heroicons/react/24/solid';

export default function History() {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const router = useRouter();

    useEffect(() => {
        const fetchHistory = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                router.push('/login');
                return;
            }

            try {
                const response = await axios.get('http://localhost:5000/api/career/history', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setHistory(response.data);
            } catch (err) {
                console.error(err);
                if (err.response?.status === 401) {
                    localStorage.removeItem('token');
                    router.push('/login');
                } else {
                    setError('Failed to load history.');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, [router]);

    return (
        <div className="flex min-h-screen">
            <Sidebar />

            <main className="flex-1 ml-64 p-8">
                <header className="mb-8 p-6 rounded-2xl bg-white/40 backdrop-blur-xl border border-white/50 shadow-sm">
                    <h1 className="text-3xl font-bold text-slate-900">Activity History</h1>
                    <p className="text-slate-600 mt-2">View your past career analysis sessions.</p>
                </header>

                <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-white/50 overflow-hidden">
                    {loading ? (
                        <div className="p-12 flex justify-center">
                            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
                        </div>
                    ) : error ? (
                        <div className="p-8 text-center text-red-500">{error}</div>
                    ) : history.length === 0 ? (
                        <div className="p-12 text-center text-slate-500">
                            <ClockIcon className="w-12 h-12 mx-auto text-slate-300 mb-3" />
                            No history found. Start by generating a career path!
                        </div>
                    ) : (
                        <div className="divide-y divide-slate-100">
                            {history.map((item) => (
                                <div key={item.id} className="p-6 hover:bg-slate-50 transition-colors">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-2 text-sm text-slate-500">
                                            <CalendarIcon className="w-4 h-4" />
                                            {new Date(item.timestamp).toLocaleDateString()} at {new Date(item.timestamp).toLocaleTimeString()}
                                        </div>
                                        <div className="flex gap-2">
                                            {item.department && (
                                                <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-xs font-bold uppercase">
                                                    {item.department}
                                                </span>
                                            )}
                                            {item.year && (
                                                <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-xs font-bold uppercase">
                                                    Year {item.year}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                                        {/* Skills Analysis */}
                                        <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                                            <h4 className="flex items-center gap-2 font-bold text-slate-800 text-sm mb-2">
                                                <BriefcaseIcon className="w-4 h-4 text-blue-500" />
                                                Skills Analysis
                                            </h4>
                                            <p className="text-xs text-slate-500 mb-1">Input Skills:</p>
                                            <p className="text-sm font-medium text-slate-700 mb-3 line-clamp-2">{item.skills}</p>

                                            <p className="text-xs text-slate-500 mb-1">Recommendation:</p>
                                            <p className="text-blue-700 font-bold">{item.recommendedRole || "N/A"}</p>
                                        </div>

                                        {/* Interest Analysis */}
                                        <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-100">
                                            <h4 className="flex items-center gap-2 font-bold text-slate-800 text-sm mb-2">
                                                <LightBulbIcon className="w-4 h-4 text-amber-500" />
                                                Interest Analysis
                                            </h4>
                                            <p className="text-xs text-slate-500 mb-1">Interest Area:</p>
                                            <p className="text-sm font-medium text-slate-700 mb-3 line-clamp-2">{item.areaOfInterest || "Not provided"}</p>

                                            <p className="text-xs text-slate-500 mb-1">Recommendation:</p>
                                            <p className="text-amber-700 font-bold">{item.interestRecommendation || "N/A"}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
