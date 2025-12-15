import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
    {
        name: "Sarah M.",
        rating: 5,
        text: "I've never used an oil that absorbs this quickly. My hair feels completely transformed after just two weeks using Halal Veda."
    },
    {
        name: "Ahmed K.",
        rating: 5,
        text: "The scent is subtle and earthy, exactly what I wanted. It's now an essential part of my daily routine."
    },
    {
        name: "Jessica R.",
        rating: 5,
        text: "Finally, a product that is truly organic and delivers on its promises. Highly recommended for anyone with dry scalp."
    }
];

const Reviews = () => {
    return (
        <section id="reviews" className="relative w-full min-h-screen bg-cream dark:bg-jungle-green text-jungle-green dark:text-cream py-24 px-6 lg:px-12 transition-colors duration-500 border-t border-current/5">
            <div className="max-w-7xl mx-auto w-full flex flex-col justify-center h-full">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <span className="text-sm font-medium tracking-[0.2em] uppercase opacity-60">Testimonials</span>
                    <h2 className="text-4xl lg:text-6xl font-bold mt-4 tracking-tight max-w-2xl">
                        Trusted by Thousands Across the Globe
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="p-10 bg-current/5 rounded-none md:rounded-3xl backdrop-blur-sm"
                        >
                            <div className="flex gap-1 mb-6 text-yellow-500">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={18} fill="currentColor" />
                                ))}
                            </div>
                            <p className="text-lg lg:text-xl font-light italic mb-8 opacity-90 leading-relaxed">"{review.text}"</p>
                            <div className="font-bold tracking-wide uppercase text-sm opacity-60">
                                — {review.name}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Reviews;
