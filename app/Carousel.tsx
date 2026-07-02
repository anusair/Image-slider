"use client";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination"
import "swiper/css/navigation"


import {
  Pagination,
  Navigation,
  FreeMode,
} from "swiper/modules";

const images = [
  {
    src: "/Images/image-1.jpg",
    title: "Image-1",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. ",
  },
  {
    src: "/Images/image-2.jpg",
    title: "Image-2",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. ",
  },
  {
    src: "/Images/image-3.jpg",
    title: "Image-3",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. ",
  },
  {
    src: "/Images/image-4.jpg",
    title: "Image-4",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. ",
  },
  {
    src: "/Images/image-4.jpg",
    title: "Image-4",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. ",
  },
  {
    src: "/Images/image-4.jpg",
    title: "Image-4",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. ",
  },
];

function Carousel() {
  return (
    <Swiper
      className="w-[75%] overflow-hidden"
      coverflowEffect={{
        slideShadows: true,
        rotate: 30,
      }}
      breakpoints={{
        320: { slidesPerView: 1 },
        640: { slidesPerView: 2 }, 
        1024: { slidesPerView: 3 }, 
      }}
      freeMode={true}
      pagination={{
        clickable: true
      }}
      navigation={{
        enabled: true
      }}
      modules={[Pagination, FreeMode , Navigation]}
    >
      {images.map((img, i) => (
        <SwiperSlide key={i}>
          <div className="relative rounded-xl overflow-hidden h-[620px] w-[80%] mx-auto group mb-10">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ background: `url(${img.src})` }}
            />
            <div className="absolute inset-0 bg-black opacity-10 group-hover:opacity-50" />
            <div className="absolute -bottom-96 flex flex-col gap-3 text-white p-3 opacity-50 group-hover:bottom-0 group-hover:opacity-100 duration-300 ">
              <h1 className="text-xl lg:text-2xl">{img.title}</h1>
              <p className="lg:text-[18px]">{img.desc}</p>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default Carousel;
