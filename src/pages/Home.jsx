import React from "react";
import Banner from "../component/Banner";
import VoluteerPostCard from "../component/VoluteerPostCard";
import MyMarquee from "../component/Mymaquee";
import Faq from "../component/Faq";
import Contact from "../component/Contact";

const Home = () => {
  return (
    <div className="py-16">
      <Banner></Banner>
      <MyMarquee></MyMarquee>
      <VoluteerPostCard></VoluteerPostCard>
      <Faq></Faq>
      <Contact></Contact>
    </div>
  );
};

export default Home;
