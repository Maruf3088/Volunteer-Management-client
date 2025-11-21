import React from "react";
import Animated from "./Animated";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import banner1 from "../assets/banner1.jpg";
import banner2 from "../assets/banner2.jpg";
import banner3 from "../assets/banner3.jpg";

import { Autoplay, Pagination, Navigation } from "swiper/modules";
import Slider from "./Slider";

const Banner = () => {
  return (
    <Animated className="">
      <div className="">
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={false}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper "
      >
        <SwiperSlide>
          <Slider
            banner={banner1}
            title="Empowering Communities by Connecting Passionate Volunteers with"
            span="Meaningful Opportunities"
            subtitle="Our platform helps volunteers and organizations work together seamlessly, creating lasting impact and fostering a culture of service, collaboration, and community growth."
          ></Slider>
        </SwiperSlide>
        <SwiperSlide>
          <Slider
            banner={banner2}
            title="Become a Part of the Global Movement That Drives  in Every Community"
            span="Positive Change"
            subtitle="Register today to find volunteer opportunities that match your skills, passions, and schedule, and start making a real difference in the lives of those who need it most."
          />
        </SwiperSlide>
        <SwiperSlide>
          <Slider
            banner={banner3}
            title="Easily Manage, Organize, and Track Your  Efficiency and Transparency"
            span="Volunteer Programs with"
            subtitle="Our system allows organizations to assign tasks, monitor progress, and communicate with volunteers effortlessly, ensuring every initiative runs smoothly and achieves maximum impact."
          />
        </SwiperSlide>
      </Swiper>
      </div>
    </Animated>
  );
};

export default Banner;
