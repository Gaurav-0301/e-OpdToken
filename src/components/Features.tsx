import { useRef } from 'react';
import Title from './Title';
import { motion } from 'framer-motion';
// Fixed the missing comma between Calendar and CheckCircle below
import { MessageSquare, Calendar, CheckCircle, BarChart3, BellRing, Smartphone } from 'lucide-react';

const featuresData = [
    {
        icon: <Calendar className="size-6 text-violet-400" />,
        title: "Simple Web Booking",
        desc: "Skip the long queues with our user-friendly web form. Log in, fill in your details, and secure your slot in under a minute."
    },
    {
        icon: <MessageSquare className="size-6 text-green-400" />,
        title: "WhatsApp Bot Integration",
        desc: "Book appointments via chat. Our AI bot handles your name, date, and time preferences instantly through a simple WhatsApp message."
    },
    {
        icon: <BarChart3 className="size-6 text-sky-400" />,
        title: "Live Appointment Tracking",
        desc: "Stay updated with real-time queue tracking. Know exactly when it's your turn without waiting in a crowded lobby."
    },
    {
        icon: <BellRing className="size-6 text-amber-400" />,
        title: "Automated Notifications",
        desc: "Receive instant booking confirmations and reminders automatically sent to your device as your appointment nears."
    },
    {
        icon: <CheckCircle className="size-6 text-emerald-400" />,
        title: "Smart One-Tap Actions",
        desc: "Final notifications come with magic links to Confirm, Cancel, Skip, or Reschedule your visit with a single click."
    },
    {
        icon: <Smartphone className="size-6 text-indigo-400" />,
        title: "Patient-Centric UI",
        desc: "A clean, modern dashboard designed for accessibility, ensuring a stress-free experience for patients of all ages."
    }
];

export default function Features() {
    // Correctly typed for TypeScript since your file is .tsx
    const refs = useRef<(HTMLDivElement | null)[]>([]);

    return (
        <section id="features" className="py-20 2xl:py-32">
            <div className="max-w-6xl mx-auto px-4">
                <Title
                    title="Our Solution"
                    heading="Smart OPD Management"
                    description="We've combined web convenience with WhatsApp accessibility to create a seamless healthcare journey from booking to consultation."
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {featuresData.map((feature, i) => (
                        <motion.div
                            ref={(el) => {
                                refs.current[i] = el;
                            }}
                            initial={{ y: 100, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.1 + i * 0.1 }}
                            key={i}
                            onAnimationComplete={() => {
                                const card = refs.current[i];
                                if (card) {
                                    card.classList.add("transition", "duration-300", "hover:border-white/15", "hover:-translate-y-1", "cursor-default");
                                }
                            }}
                            className="rounded-2xl p-8 bg-white/3 border border-white/6 group"
                        >
                            <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {feature.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}