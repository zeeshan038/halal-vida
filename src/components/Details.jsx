import React from 'react';
import { motion } from 'framer-motion';
import { Droplet, Leaf, ShieldCheck, Sun } from 'lucide-react';

const users = [
    {
        title: "100% Organic",
        description: "Sourced directly from nature, free from synthetic additives.",
        icon: <Leaf size={32} />
    },
    {
        title: "Cold Pressed",
        description: "Extracted without heat to preserve maximum nutrients.",
        icon: <Droplet size={32} />
    },
    {
        title: "Chemical Free",
        description: "No parabens, sulfates, or artificial fragrances.",
        icon: <ShieldCheck size={32} />
    },
    {
        title: "Sun Infused",
        description: "Enriched with solar energy for enhanced potency.",
        icon: <Sun size={32} />
    }
];

const Details = () => {
    return (
        <section id="details" className="relative w-full min-h-screen bg-cream dark:bg-jungle-green text-jungle-green dark:text-cream py-24 px-6 lg:px-12 transition-colors duration-500 flex items-center">
            <div className="max-w-7xl mx-auto w-full">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <span className="text-sm font-medium tracking-[0.2em] uppercase opacity-60">Pure & Potent</span>
                    <h2 className="text-4xl lg:text-6xl font-bold mt-4 tracking-tight">Nature's Best Kept Secret</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {users.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group p-8 border border-current/10 hover:border-current/30 rounded-2xl transition-all duration-300 hover:bg-current/5"
                        >
                            <div className="mb-6 opacity-80 group-hover:opacity-100 transition-opacity">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="opacity-70 leading-relaxed font-light">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Details;
