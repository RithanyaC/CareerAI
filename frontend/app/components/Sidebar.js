"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    HomeIcon,
    UserIcon,
    AcademicCapIcon,
    MapIcon,
    ArrowLeftOnRectangleIcon,
    ClockIcon
} from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { useRouter } from 'next/navigation';

const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
    { name: 'Career Paths', href: '/career-path', icon: MapIcon },
    { name: 'History', href: '/history', icon: ClockIcon },
    // { name: 'Profile', href: '/profile', icon: UserIcon },
    { name: 'Resources', href: '/resources', icon: AcademicCapIcon },
];


export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = () => {
        localStorage.removeItem('token');
        router.push('/login');
    };

    return (
        <div className="flex flex-col w-64 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 h-screen text-white shadow-2xl fixed border-r border-slate-700/50">
            <div className="flex items-center justify-center h-24 border-b border-slate-700/50">
                <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-300 to-teal-200 bg-clip-text text-transparent tracking-tight">
                    CareerAI
                </h1>
            </div>
            <div className="flex-1 flex flex-col gap-2 p-4 mt-4">
                {navigation.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href === '/profile' ? '#' : item.href}
                            className={clsx(
                                'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group',
                                isActive
                                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/25 scale-[1.02]'
                                    : 'text-slate-400 hover:bg-white/5 hover:text-white hover:translate-x-1'
                            )}
                        >
                            <item.icon className={clsx("w-6 h-6 transition-colors", isActive ? "text-white" : "text-slate-400 group-hover:text-cyan-300")} />
                            <span className="font-medium tracking-wide">{item.name}</span>
                        </Link>
                    );
                })}
            </div>
            <div className="p-4 border-t border-slate-700/50 bg-slate-900/50 backdrop-blur-sm">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors duration-200 group"
                >
                    <ArrowLeftOnRectangleIcon className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </div>
    );
}
