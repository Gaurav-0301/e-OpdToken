import { ArrowRightIcon, MessageCircle, Activity, BellRing, CheckCircle2 } from 'lucide-react'; // Swapped for healthcare icons
import { PrimaryButton, GhostButton } from './Buttons';
import { motion } from 'framer-motion';
import docimg from '../assets/docimg.jpg'

export default function Hero() {
    const trustedUserImages = [
        'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=50',
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50',
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop'
    ];

    const mainImageUrl = docimg;

    const galleryStripImages = [
        'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=100',
        'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=100',
        'https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=100',
    ];

    // Updated for Healthcare trust
    const trustedLogosText = [
        'City Hospital',
        'Wellness Clinics',
        'Private Practitioners',
        'Emergency Care',
        'Diagnostic Labs'
    ];

    return (
        <>
            <section id="home" className="relative z-10">
                <div className="max-w-6xl mx-auto px-4 min-h-screen max-md:w-screen max-md:overflow-hidden pt-32 md:pt-26 flex items-center justify-center">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                        <div className="text-left">
                            {/* Trust Badge */}
                            <motion.div className="inline-flex items-center gap-3 pl-3 pr-4 py-1.5 rounded-full bg-white/10 mb-6 justify-start"
                                initial={{ y: 60, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
                            >
                                <div className="flex -space-x-2">
                                    {trustedUserImages.map((src, i) => (
                                        <img key={i} src={src} alt={`User ${i + 1}`} className="size-6 rounded-full border border-black/50" />
                                    ))}
                                </div>
                                <span className="text-xs text-gray-200/90">
                                    Trusted by 10,000+ patients
                                </span>
                            </motion.div>

                            {/* Main Heading */}
                            <motion.h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 max-w-xl"
                                initial={{ y: 60, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.1 }}
                            >
                                Your Health, <br />
                                <span className="bg-clip-text text-transparent bg-linear-to-r from-indigo-300 to-indigo-400">
                                    Just a WhatsApp away
                                </span>
                            </motion.h1>

                            {/* Subtext */}
                            <motion.p className="text-gray-300 max-w-lg mb-8"
                                initial={{ y: 60, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.2 }}
                            >
                                e-OpdToken streamlines your medical visits. Book via our simple web form 
                                or instantly through WhatsApp. Real-time tracking and automated 
                                notifications keep you informed every step of the way.
                            </motion.p>

                            {/* CTAs */}
                            <motion.div className="flex flex-col sm:flex-row items-center gap-4 mb-8"
                                initial={{ y: 60, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.3 }}
                            >
                                <a href="/login" className="w-full sm:w-auto">
                                    <PrimaryButton className="max-sm:w-full py-3 px-7">
                                        Login to Book
                                        <ArrowRightIcon className="size-4" />
                                    </PrimaryButton>
                                </a>

                                <GhostButton className="max-sm:w-full max-sm:justify-center py-3 px-5 border border-white/10">
                                    <MessageCircle className="size-4 text-green-400" />
                                    Book via WhatsApp
                                </GhostButton>
                            </motion.div>

                            {/* Feature Pills */}
                            <motion.div className="flex sm:inline-flex overflow-hidden items-center max-sm:justify-center text-sm text-gray-200 bg-white/10 rounded"
                                initial={{ y: 60, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.1 }}
                            >
                                <div className="flex items-center gap-2 p-2 px-3 sm:px-6.5 hover:bg-white/3 transition-colors">
                                    <BellRing className="size-4 text-sky-400" />
                                    <div>
                                        <div>Smart Notifications</div>
                                        <div className="text-xs text-gray-400">Confirm or cancel via link</div>
                                    </div>
                                </div>

                                <div className="hidden sm:block h-6 w-px bg-white/6" />

                                <div className="flex items-center gap-2 p-2 px-3 sm:px-6.5 hover:bg-white/3 transition-colors">
                                    <Activity className="size-4 text-cyan-400" />
                                    <div>
                                        <div>Live Tracking</div>
                                        <div className="text-xs text-gray-400">Know your queue status</div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Right: Dashboard Mockup */}
                        <motion.div className="mx-auto w-full max-w-lg"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1, delay: 0.5 }}
                        >
                            <motion.div className="rounded-3xl overflow-hidden border border-white/6 shadow-2xl bg-linear-to-b from-black/50 to-transparent">
                                <div className="relative aspect-16/10 bg-gray-900">
                                    <img src={mainImageUrl} alt="Appointment Tracking Interface" className="w-full h-full object-cover object-center opacity-80" />
                                    
                                    {/* Overlay Status Tag */}
                                    <div className="absolute left-4 top-4 px-3 py-1 rounded-full bg-green-500/20 backdrop-blur-md text-green-300 text-[10px] flex items-center gap-1 border border-green-500/30">
                                        <span className="size-1.5 rounded-full bg-green-400 animate-pulse" />
                                        Tracking Active
                                    </div>

                                    <div className="absolute right-4 bottom-4">
                                        <button className="inline-flex items-center gap-2 rounded-full px-4 py-2 bg-indigo-600/90 backdrop-blur-sm hover:bg-indigo-500 transition focus:outline-none">
                                            <CheckCircle2 className="size-4" />
                                            <span className="text-xs">Confirm Visit</span>
                                        </button>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Patient Stats */}
                            <div className="mt-4 flex gap-3 items-center justify-start">
                                {galleryStripImages.map((src, i) => (
                                    <motion.div key={i} className="w-14 h-10 rounded-lg overflow-hidden border border-white/6"
                                        initial={{ y: 20, opacity: 0 }}
                                        whileInView={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.1 + i * 0.1 }}
                                    >
                                        <img src={src} alt="clinic" className="w-full h-full object-cover opacity-60" />
                                    </motion.div>
                                ))}
                                <motion.div className="text-sm text-gray-400 ml-2 flex items-center gap-2"
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ delay: 0.4 }}
                                >
                                    <div className="relative flex h-3.5 w-3.5 items-center justify-center">
                                        <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
                                        <span className="relative inline-flex size-2 rounded-full bg-green-600" />
                                    </div>
                                    1,200+ Tokens served today
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* PARTNER MARQUEE */}
            <motion.section className="border-y border-white/6 bg-white/1"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
            >
                <div className="max-w-6xl mx-auto px-6 py-6 overflow-hidden">
                    <div className="flex gap-14 items-center justify-center animate-marquee whitespace-nowrap opacity-50">
                        {trustedLogosText.concat(trustedLogosText).map((logo, i) => (
                            <span key={i} className="mx-6 text-sm md:text-base font-semibold text-gray-400">
                                {logo}
                            </span>
                        ))}
                    </div>
                </div>
            </motion.section>
        </>
    );
}