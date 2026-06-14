import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import image from "../assets/image.png";

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);

          // Start exit animation
          setIsExiting(true);

          return 100;
        }

        return prev + 1;
      });
    }, 35);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
         initial={{ y: 0 }}

        exit={{

            y: "-100%",

            borderBottomLeftRadius: "80px",

            borderBottomRightRadius: "80px",

        }}

        transition={{

            duration: 0.5,

            ease: [0.76, 0, 0.24, 1],

        }}
      onAnimationComplete={() => {
        if (isExiting) {
          navigate("/home");
        }
      }}
      className="fixed inset-0 z-[99999] bg-[#072850] overflow-hidden text-white flex flex-col items-center justify-center"
    >
      {/* Logo */}
      <motion.img
        src={image}
        alt="Logo"
        initial={{ opacity: 0, scale: 1.2 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-40 mb-8"
      />

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-4xl md:text-5xl font-bold text-cyan-400 tracking-widest"
      >
        SEAWAY TRANS
      </motion.h1>

      <p className="text-gray-300 mt-3 mb-10">
        Global Logistics Solution
      </p>

      {/* Loading Bar */}
      <div className="w-64 md:w-96 h-[6px] bg-white/20 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-yellow-500 to-cyan-400"
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ ease: "linear" }}
        />
      </div>

      {/* Percentage */}
      <div className="mt-6 text-2xl font-bold text-yellow-400">
        {progress}%
      </div>

      {/* Loading Text */}
      <p className="mt-4 text-sm tracking-[5px] text-gray-300">
        PREPARING FINAL NETWORK...
      </p>

      {/* Animated Dots */}
      <div className="flex gap-3 mt-8">
        {[0, 0.2, 0.4].map((delay, index) => (
          <motion.div
            key={index}
            className="w-3 h-3 rounded-full bg-cyan-400"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              delay,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
};
  
export default LoadingScreen;