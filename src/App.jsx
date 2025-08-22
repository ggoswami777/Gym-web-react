import React from "react";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import Equipments from "./components/Equipments/Equipments";
import Banner from "./components/Banner/Banner";
import img1 from "./assets/img1.png";
import img2 from "./assets/img2.png";
import TabComp from "./components/Tab/TabComp";
import Testimonials from "./components/Testimonials/Testimonials";
import Banner2 from "./components/Banner/Banner2";
import Footer from "./components/Footer/Footer";

const BannerData={
  image:img1,
  title:"The Importants To Take Care of Yourself",
  subtitle:"The Importants To Take Care Of Yourself Lorem ipsum dolor sit amet consectetur, adipisicing elit. Id nam obcaecati sequi odio dolore officia magni reiciendis, architecto, eos, aut asperiores reprehenderit quas rerum omnis facilis quam eius doloribus maxime! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Beatae vero inventore assumenda ducimus alias doloribus.",
  link:'#'
}
const Banner2Data={
  image:img2,
  title:"The Importants To Take Care of Yourself",
  subtitle:"The Importants To Take Care Of Yourself Lorem ipsum dolor sit amet consectetur, adipisicing elit. Id nam obcaecati sequi odio dolore officia magni reiciendis, architecto, eos, aut asperiores reprehenderit quas rerum omnis facilis quam eius doloribus maxime! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Beatae vero inventore assumenda ducimus alias doloribus.",
  link:'#'
}
export default function App() {
  return (
    <div className="overflow-x-hidden">
      <div>
        <Navbar />
        <Hero />
      </div>
      <Equipments/>
      <Banner {...BannerData}/>
      <TabComp/>
      <Banner {...Banner2Data}/>
      <Testimonials/>
      <Banner2/>
      <Footer/>
    </div>
  );
}
