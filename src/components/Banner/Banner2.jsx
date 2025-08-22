import { motion } from "framer-motion";
import React from "react";
import { SlideLeft} from "../../utility/animation";

const Banner2 = () => {
  return (
    <div className="conatainer my-14">
        <div className="bg-[#f9f9f9] py-14 md:py-24 flex justify-center items-center">
            {/* brand info */}
            <div className="flex flex-col justify-center text-center space-y-8 lg:px-44">
                <motion.h1
                variants={SlideLeft(0.5)} initial="hidden" whileInView={"visible"} viewport={{once:true}} className="text-3xl lg:text-5xl font-bold  uppercase">Get 20% Discount On Your First Order, Are You Ready To Buy</motion.h1>
                <motion.p variants={SlideLeft(0.7)} initial="hidden" whileInView={"visible"} viewport={{once:true}}  className="">We will make sure you get the right and the best quality products for your workout</motion.p>
                <motion.div variants={SlideLeft(0.9)} initial="hidden" whileInView={"visible"} viewport={{once:true}}  className="flex justify-center gap-6">
                    <button className="bg-[#ff8901] text-white font-semibold py-3 px-6 rounded-md hover:!scale-110 duration-300 flex items-center gap-2">Learn More</button>
                    <button className="hover:bg-[#ff8901] text-[#ff8901] font-semibold hover:text-white rounded-md border-2 border-[#ff8901] px-6 py-2 duration-200 ">Stay In Touch</button>
                </motion.div>
            </div>
        </div>
    </div>
  );
};

export default Banner2;
