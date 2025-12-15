import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroVideo from '../assets/halal-vida-video.mp4';
import logo from '../assets/logo.png';

const Hero = () => {
    return (
        <div id="hero" className="relative w-full h-[100dvh] overflow-hidden bg-cream dark:bg-jungle-green text-white transition-colors duration-500">
            {/* Background Video */}
            <video
                autoPlay

                muted
                className="absolute top-0 left-0 w-full h-full object-cover z-0"
            >
                <source src={heroVideo} type="video/mp4" />
            </video>

            {/* Gradient Overlay for Readability - Adjusts based on theme */}
            <div className="absolute inset-0 bg-gradient-to-r from-cream/80 via-cream/30 to-transparent dark:from-black/80 dark:via-black/30 dark:to-transparent z-0 pointer-events-none transition-colors duration-500" />

            {/* Navbar / Logo Area */}
            <div className="absolute top-0 left-0 w-full z-20 px-6 lg:px-12 py-8 flex justify-between items-center pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="pointer-events-auto"
                >
                    <h1 className="lg:text-6xl text-4xl tracking-tighter leading-none mb-4 text-[#76a24b]">halal
                        <span className="text-cream">veda</span>
                    </h1>
                </motion.div>
            </div>

            {/* Content Grid */}
            <div className="relative z-10 w-full h-full grid grid-cols-1 lg:grid-cols-12 px-6 lg:px-12 py-12">

                {/* Left Overlay: Text Content */}
                <div className="col-span-1 lg:col-span-4 flex flex-col justify-center h-full space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <span className="inline-block py-1 px-3 border border-current rounded-full text-xs font-medium tracking-widest uppercase mb-4">
                            100% RAW
                        </span>
                        <h1 className="text-6xl lg:text-8xl font-bold tracking-tighter leading-none mb-4">
                            Halal Veda Oil
                        </h1>
                        <p className="text-lg lg:text-xl opacity-90 max-w-md leading-relaxed font-light">
                            Revitalize your hair with nature’s finest essence. A premium blend of organic oils designed to nourish, strengthen, and restore your hair's natural shine.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex items-center gap-4"
                    >
                        <button className="group relative px-8 py-4 bg-transparent border border-current overflow-hidden transition-all hover:bg-jungle-green hover:text-cream dark:hover:bg-cream dark:hover:text-jungle-green">
                            <span className="relative z-10 font-bold tracking-wider flex items-center gap-2">
                                ORDER NOW <ArrowRight size={18} />
                            </span>
                        </button>
                    </motion.div>
                </div>

                {/* Center: The Void */}
                <div className="hidden lg:block lg:col-span-4 pointer-events-none"></div>

                {/* Right Side: Scroll Progress / Anchors */}
                <div className="hidden lg:flex lg:col-span-4 flex-col justify-center items-end h-full space-y-8 text-sm font-medium tracking-widest">
                    <motion.div
                        className="flex flex-col gap-6 items-end"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        <a href="#hero" className="flex items-center gap-3 opacity-100 hover:opacity-100 transition-opacity">
                            <span>01</span>
                            <div className="w-12 h-[1px] bg-current"></div>
                            <span>HERO</span>
                        </a>
                        <a href="#details" className="flex items-center gap-3 opacity-40 hover:opacity-100 transition-opacity cursor-pointer">
                            <span>02</span>
                            <div className="w-6 h-[1px] bg-current"></div>
                            <span>DETAILS</span>
                        </a>
                        <a href="#reviews" className="flex items-center gap-3 opacity-40 hover:opacity-100 transition-opacity cursor-pointer">
                            <span>03</span>
                            <div className="w-6 h-[1px] bg-current"></div>
                            <span>REVIEWS</span>
                        </a>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
