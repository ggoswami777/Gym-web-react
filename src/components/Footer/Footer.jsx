import React from "react";
import { FaDumbbell, FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { HiLocationMarker } from "react-icons/hi";

const Footer = () => {
  return (
    <div className="bg-gradient-to-r from-gray-900 to-gray-950   dark:bg-black rounded-t-3xl">
        <div className="container">
            {/* brand info section */}
            <div className="grid md:grid-cols-4 md:gap-4 py-5 border-t-2 border-gray-300/10 text-white">
                <div className="py-8 px-4 space-y-4">
                    <div className="text-2xl flex items-center gap-2 font-bold uppercase">
                        <FaDumbbell/>
                        <p>Coders</p>
                        <p className="text-[#fb923c]">Gym</p>
                    </div>
                    <p className="text-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatibus.</p>
                    <div className="flex items-center justify-center gap-5 !mt-6 ">
                        <a href="#">
                            <HiLocationMarker className="text-3xl "/>
                        </a>
                        <a href="#">
                            <FaInstagram className="text-3xl "/>
                        </a>
                        <a href="#">
                            <FaFacebook className="text-3xl "/>
                        </a>
                        <a href="#">
                            <FaLinkedin className="text-3xl "/>
                        </a>
                    </div>
                </div>
            {/* Footer Links */}
            <div className="grid grid-cols-2 md:grid-cols-3 md:col-span-3 md:ml-14">
                <div className="py-8 px-4">
                    <h1 className="sm:text-xl text-xl font-bold sm:text-left text-justify mb-5 ">Important Links</h1>
                    <ul className="flex flex-col gap-3">
                        <li>
                            <a href="#">Home</a>
                        </li>
                        <li>
                            <a href="#">About</a>
                        </li>
                        <li>
                            <a href="#">Services</a>
                        </li>
                        <li>
                            <a href="#">Login</a>
                        </li>
                    </ul>
                </div>
                <div className="py-8 px-4">
                    <h1 className="sm:text-xl text-xl font-bold sm:text-left text-justify mb-5 ">Company</h1>
                    <ul className="flex flex-col gap-3">
                        <li>
                            <a href="#">Our Company</a>
                        </li>
                        <li>
                            <a href="#">Privacy Policy</a>
                        </li>
                        
                    </ul>
                </div>
            </div>
            </div>
        </div>
    </div>  );
};

export default Footer;
