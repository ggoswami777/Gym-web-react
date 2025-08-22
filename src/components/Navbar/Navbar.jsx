import React from "react";

import { CiSearch } from "react-icons/ci";
import { PiShoppingCartThin } from "react-icons/pi";
import { MdMenu } from "react-icons/md";
import { FaDumbbell } from "react-icons/fa";
import ResponsiveMenu from "./ResponsiveMenu";
import { NavbarMenu } from "../../mockData/data";
import { SlideUp } from "../../utility/animation";
import { motion } from "framer-motion";



const Navbar=()=>{
    const [open,setOpen]=React.useState(false);
    return(
        <>
            <nav>
                <motion.div variants={SlideUp(0.3)}
                            initial="hidden"
                            animate="visible" className="container flex justify-between py-8 px-5">
                    {/* logo section */}
                    <div className="text-2xl flex items-center gap-2 font-bold uppercase">
                        <FaDumbbell/>
                        <p>Coders</p>
                        <p className="text-[#fb923c]">Gym</p>
                    </div>
                    {/* Menu section */}
                    <div className="hidden md:block">
                        <ul className="flex items-centre gap-6 text-gray-600">
                            {
                                NavbarMenu.map((item)=>{
                                    return <li key={item.id}>
                                        <a href={item.link} className="inline-block py-1 px-3 hover:text-[#ff8901]  font-semibold">{item.title}</a>
                                    </li>
                                })
                            }
                        </ul>
                    </div>
                    {/* Icons section */}
                    <div className="flex items-centre gap-4">
                        <button className="text-2xl hover:bg-[#ff8901] hover:text-white rounded-full p-2 duration-200">
                            <CiSearch  />
                        </button>
                        <button className="text-2xl hover:bg-[#ff8901] hover:text-white rounded-full p-2 duration-200">
                            <PiShoppingCartThin/>
                        </button>
                        <button className="hover:bg-[#ff8901] text-[#ff8901] font-semibold hover:text-white rounded-md border-2 border-[#ff8901] px-6 py-2 duration-200 hidden md:block">Login</button>
                    </div>
                    {/* Mobile Hamburger Menu section */}
                    <div className="md:hidden" onClick={()=>setOpen(!open)}>
                        <MdMenu className="text-4xl"/>
                    </div>
                </motion.div>
            </nav>
            {/* Mobile Sidebar Section */}
            <ResponsiveMenu open={open}/>
        </>
    )
}
export default Navbar;