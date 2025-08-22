import React ,{useState} from "react";
import { ProductsData } from "../../mockData/data";
import { motion } from "framer-motion";


const TabComp = () => {
    const [activeTab,setActiveTab]=useState('All');
    const tabs=["All","Yoga","Fitness","Muscles"];
    const filteredCards=activeTab==="All"?ProductsData:ProductsData.filter((card)=>card.category===activeTab);
  return (
    <>
        <div className="container my-12 md:my-16">
            {/* tabs button section */}
            <div className="flex space-x-4 mb-4 p-6">
                {
                    tabs.map((tab)=>(
                        <button className={`py-2 px-4 rounded ${activeTab===tab? "bg-[#ff8901] text-white" : "bg-gray-200 text-gray-700"}`} key={tab} onClick={()=>setActiveTab(tab)}>{tab}</button>
                    ))
                }
            </div>
            {/* tab cards section */}
            <div className="ml-2 mr-2 lg:mr-auto lg:ml-5   grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
                {
                    filteredCards.map((card)=>(
                       <motion.div
                       id={card.id}
                       key={card.id}
                       initial={{opacity:0,x:10}}
                       whileInView={{opacity:1,x:0}}
                       className="p-4 border rounded shadow-sm space-y-2 border-gray-500">
                            <img className="h-[240px] w-full object-cover" src={card.image} alt=""/>
                            <p className="text-xl font-semibold">{card.title}</p>
                            <p className="text-gray-500">{card.category}</p>
                        </motion.div>
                    ))
                }
            </div>
        </div>
    </>
  );
};

export default TabComp;
