import { ChevronDownIcon } from 'lucide-react';
import Title from './Title';
import { useRef } from 'react';
import { motion } from 'framer-motion';

const eopdFaqData = [
    {
        question: "What is eOPD Token?",
        answer: "eOPD Token is a digital OPD token management system that helps patients book OPD tokens easily and allows clinics to manage OPD queues efficiently."
    },
    {
        question: "How can I book an OPD token?",
        answer: "You can book an OPD token through call or message simulation on the platform. Once booked, you will receive a confirmation with your token number."
    },
    {
        question: "Are tokens issued on a first-come, first-served basis?",
        answer: "Yes, tokens are issued strictly in the order in which requests are received to ensure fairness and transparency."
    },
    {
        question: "What happens if the doctor is unavailable?",
        answer: "In case of planned leave, token booking is disabled in advance. For emergency closures, all booked tokens are automatically cancelled and patients are notified."
    },
    {
        question: "Can I check my token status online?",
        answer: "Yes, patients can view the current token being served and upcoming tokens through the live OPD status section."
    },
    {
        question: "Is eOPD Token free to use?",
        answer: "Yes, eOPD Token is designed as a simple and cost-effective solution for local clinics and patients."
    },
    {
        question: "Who can use this system?",
        answer: "eOPD Token can be used by patients, doctors, and clinic staff to manage OPD sessions smoothly."
    }
];

export default function Faq() {
    // Correctly typing the ref array for HTMLDetailsElement
    const refs = useRef<(HTMLDetailsElement | null)[]>([]);

    return (
        <section id="faq" className="py-20 2xl:py-32 bg-[#030303]">
            <div className="max-w-3xl mx-auto px-4">

                <Title
                    title="FAQ"
                    heading="Frequently asked questions"
                    description="Quick answers to common questions about eOPD Token and OPD token booking."
                />

                <div className="space-y-4">
                    {eopdFaqData.map((faq, i) => (
                        <motion.details
                            key={i}
                            ref={(el) => { refs.current[i] = el; }}
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{
                                type: "spring",
                                stiffness: 200,
                                damping: 25,
                                delay: i * 0.1
                            }}
                            onAnimationComplete={() => {
                                // Safe check for ref existence
                                if (refs.current[i]) {
                                    refs.current[i]?.classList.add(
                                        "transition-all",
                                        "duration-300",
                                        "hover:border-indigo-500/30"
                                    );
                                }
                            }}
                            className="group bg-white/[0.03] border border-white/5 rounded-2xl select-none overflow-hidden"
                        >
                            <summary className="flex items-center justify-between p-5 cursor-pointer list-none outline-none">
                                <h4 className="font-semibold text-gray-200 group-open:text-indigo-400 transition-colors">
                                    {faq.question}
                                </h4>
                                <div className="p-1 bg-white/5 rounded-lg group-open:bg-indigo-500/10 transition-colors">
                                    <ChevronDownIcon className="w-5 h-5 text-gray-400 group-open:rotate-180 group-open:text-indigo-400 transition-transform duration-300" />
                                </div>
                            </summary>

                            <div className="px-5 pb-5">
                                <p className="text-sm text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                                    {faq.answer}
                                </p>
                            </div>
                        </motion.details>
                    ))}
                </div>
            </div>
        </section>
    );
}