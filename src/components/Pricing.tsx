import { Check, Calendar, MessageSquare, Clock, Users, Activity, Circle } from 'lucide-react';
import { PrimaryButton, GhostButton } from './Buttons';
import Title from './Title';
import { motion } from 'framer-motion';
import { useRef } from 'react';

const clinicStats = [
    { label: "Tokens Today", value: "128", color: "text-indigo-400" },
    { label: "Avg. Wait Time", value: "18m", color: "text-green-400" },
    { label: "Clinic Status", value: "Open", color: "text-emerald-400" },
];

const dashboardData = [
    {
        name: "Standard Booking",
        price: "Form",
        credits: "Instant",
        desc: "Best for new patients who prefer using the web portal.",
        features: ["Manual data entry", "Real-time validation", "Immediate token issue", "Email confirmation"],
        popular: false,
        icon: <Calendar className="w-5 h-5 text-indigo-400" />
    },
    {
        name: "WhatsApp Bot",
        price: "Chat",
        credits: "24/7",
        desc: "Automated AI assistant to handle bookings via mobile.",
        features: ["Auto-reply system", "Name & Date collection", "WhatsApp notifications", "Confirmation links"],
        popular: true,
        icon: <MessageSquare className="w-5 h-5 text-indigo-400" />
    },
    {
        name: "Live Tracking",
        price: "Queue",
        credits: "Live",
        desc: "Real-time monitoring of OPD flow and doctor status.",
        features: ["Token status display", "Delay notifications", "Emergency alerts", "One-click reschedule"],
        popular: false,
        icon: <Activity className="w-5 h-5 text-indigo-400" />
    }
];

export default function AppointmentDashboard() {
    const refs = useRef<(HTMLDivElement | null)[]>([]);

    return (
        <section id="appointments" className="py-20 bg-[#030303] border-t border-white/6 overflow-hidden">
            <div className="max-w-6xl mx-auto px-4">

                <Title
                    title="Services"
                    heading="Streamlined Appointment Management"
                    description="Book tokens, track queues, and receive instant WhatsApp notifications for a seamless clinic experience."
                />

                {/* --- NEW: CLINIC ANALYTICS ROW --- */}
                <div className="flex flex-wrap justify-center gap-8 md:gap-20 mb-16 relative">
                    {clinicStats.map((stat, index) => (
                        <motion.div 
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex flex-col items-center"
                        >
                            <div className="flex items-center gap-2">
                                {stat.label === "Clinic Status" && (
                                    <span className="relative flex h-3 w-3">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                                    </span>
                                )}
                                <span className={`text-3xl md:text-4xl font-extrabold tracking-tight ${stat.color}`}>
                                    {stat.value}
                                </span>
                            </div>
                            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold mt-2">
                                {stat.label}
                            </span>
                        </motion.div>
                    ))}
                </div>

                {/* --- MAIN CARDS GRID --- */}
                <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto relative">
                    {dashboardData.map((item, i) => (
                        <motion.div
                            key={i}
                            ref={(el) => { refs.current[i] = el; }}
                            initial={{ y: 100, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.1 + i * 0.1 }}
                            onAnimationComplete={() => {
                                const card = refs.current[i];
                                if (card) {
                                    card.classList.add("transition", "duration-500", "hover:scale-[1.02]");
                                }
                            }}
                            className={`relative p-8 rounded-3xl border backdrop-blur-sm transition-all duration-300 ${
                                item.popular
                                ? 'border-indigo-500/40 bg-indigo-900/10 shadow-[0_0_40px_rgba(79,70,229,0.1)]'
                                : 'border-white/5 bg-white/[0.02]'
                            }`}
                        >
                            {/* Visual Glow for Recommended Card */}
                            {item.popular && (
                                <div className="absolute -z-10 top-0 left-1/2 -translate-x-1/2 w-full h-full bg-indigo-500/5 blur-[60px] rounded-full" />
                            )}

                            {item.popular && (
                                <p className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-indigo-600 rounded-full text-[10px] font-black tracking-widest uppercase shadow-lg shadow-indigo-900">
                                    Recommended
                                </p>
                            )}

                            <div className="mb-6">
                                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-5 border border-indigo-500/20">
                                    {item.icon}
                                </div>
                                <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">{item.name}</p>
                                <div className="flex items-end gap-2 mt-1">
                                    <span className="text-4xl font-black text-white">{item.price}</span>
                                    <span className="text-xs text-gray-500 mb-2 font-medium">
                                        / {item.credits}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-400 mt-4 leading-relaxed font-medium">
                                    {item.desc}
                                </p>
                            </div>

                            <ul className="space-y-4 mb-10">
                                {item.features.map((feat, i) => (
                                    <li key={i} className="flex items-start gap-3 text-sm text-gray-300 group">
                                        <Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5 transition-transform group-hover:scale-110" />
                                        <span className="transition-colors group-hover:text-white">{feat}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-auto">
                                {item.popular ? (
                                    <PrimaryButton className="w-full py-4 rounded-2xl font-bold shadow-xl shadow-indigo-600/20 active:scale-95 transition-transform">
                                        Start Booking
                                    </PrimaryButton>
                                ) : (
                                    <GhostButton className="w-full justify-center py-4 rounded-2xl border-white/10 font-bold hover:bg-white/5 active:scale-95 transition-transform">
                                        Learn More
                                    </GhostButton>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* --- LIVE STATUS FOOTER --- */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="mt-16 p-6 rounded-[2rem] border border-white/5 bg-gradient-to-r from-white/[0.03] to-transparent flex flex-col md:flex-row items-center justify-between gap-8 group"
                >
                    <div className="flex items-center gap-5">
                        <div className="relative">
                            <div className="p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
                                <Clock className="text-indigo-400 w-6 h-6" />
                            </div>
                            <span className="absolute -top-1 -right-1 flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                            </span>
                        </div>
                        <div>
                            <h4 className="font-bold text-white text-lg">Real-time OPD Tracking</h4>
                            <p className="text-sm text-gray-400">Current Token: <span className="text-indigo-400 font-extrabold">#42</span> | Next Available: <span className="text-white font-semibold">11:15 AM</span></p>
                        </div>
                    </div>
                    <div className="flex gap-4 w-full md:w-auto">
                        <button className="flex-1 md:flex-none px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold tracking-widest uppercase transition-all border border-white/5">Confirm Token</button>
                        <button className="flex-1 md:flex-none px-6 py-3 bg-red-500/10 text-red-400 rounded-xl text-xs font-bold tracking-widest uppercase hover:bg-red-500/20 transition-all border border-red-500/10">Cancel</button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};