import React from "react";
import HeroImg from "../../assets/hero.png"
import { motion } from "framer-motion";
import { SlideRight,SlideLeft } from "../../utility/animation";



const Hero = () => {
  return (
    <section className="bg-white">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 items-center min-h-[650px] px-6 md:px-12">
        {/* Brand info */}
        <div className="flex flex-col justify-center py-14 md:py-0 font-['Segoe UI']">
          <div className="text-center md:text-left space-y-6">
            <motion.h1 
            variants={SlideRight(0.6)}
            initial="hidden"
            animate="visible"

            className="text-4xl font-serif md:text-5xl lg:text-6xl font-bold leading-snug md:leading-relaxed xl:leading-normal">
              Gym Gives you the perfect{" "}
              <span className="text-[#ff8901]">Health</span>
            </motion.h1>
            <motion.p 
            variants={SlideRight(1.2)}
            initial="hidden"
            animate="visible" className="text-gray-600 max-w-xl mx-auto md:mx-0">
              It is a long established fact that a reader will be distracted by
              the readable content of a page when looking at its layout.
            </motion.p>
            {/* button section  */}
            <motion.div 
            variants={SlideRight(1.5)}
            initial="hidden"
            animate="visible" className="flex justify-center gap-8 md:justify-start items-center !mt-4">
                <button className="bg-[#ff8901] text-white font-semibold py-3 px-6 rounded-md hover:!scale-110 duration-300 flex items-center gap-2 "> Order Now</button>
                <button className="flex justify-center gap-2 items-center gap-2">Watch Now</button>
            </motion.div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="flex justify-center items-center">
            <motion.img
            variants={SlideLeft(0.6)}
            initial="hidden"
            animate="visible" className="w-[350px] md:w-[550px] xl:w-[700px] filter:drop-shadow(-6px 8px 15px rgba(0, 0, 0, 0.2))" src={HeroImg} alt=''/>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;