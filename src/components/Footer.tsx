import { footerLinks } from '../assets/dummy-data';
import { motion } from 'framer-motion';

export default function Footer() {

    return (
        <motion.footer className="bg-white/3 border-t border-white/6 pt-10 text-gray-300"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", duration: 0.5 }}
        >
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-white/10">
                    <div>
                        {/* Make sure your logo is updated to e-OpdToken */}
                        <div className="flex items-center gap-2 mb-6">
                            <div className="size-8 rounded-lg bg-violet-600 flex items-center justify-center font-bold text-white">e</div>
                            <span className="text-xl font-bold text-white tracking-tight">e-OpdToken</span>
                        </div>
                        <p className="max-w-[410px] text-sm leading-relaxed text-gray-400">
                            Revolutionizing outpatient care through smart token management. 
                            We bridge the gap between clinics and patients with seamless web booking 
                            and intuitive WhatsApp automation.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-between w-full md:w-[50%] gap-8">
                        {footerLinks.map((section, index) => (
                            <div key={index} className="min-w-[120px]">
                                <h3 className="font-semibold text-sm text-white uppercase tracking-wider mb-5">
                                    {section.title}
                                </h3>
                                <ul className="text-sm space-y-3">
                                    {section.links.map(
                                        (link: { name: string; url: string }, i) => (
                                            <li key={i}>
                                                <a
                                                    href={link.url}
                                                    className="text-gray-400 hover:text-violet-400 transition-colors duration-200"
                                                >
                                                    {link.name}
                                                </a>
                                            </li>
                                        )
                                    )}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
                    <p>
                        © {new Date().getFullYear()} e-OpdToken. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition">Terms of Service</a>
                        <a href="#" className="hover:text-white transition">Healthcare Compliance</a>
                    </div>
                </div>
            </div>
        </motion.footer>
    );
}