import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCube, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-cube";
import "swiper/css/pagination";

import "../index.css";

import { KAKA, Apple, shawrma, burger } from "../assets";


const Slider = () => {
  return (

    <section className="bg-[wihte] py-20">

      <div className="container mx-auto flex flex-col items-center">


        <h2 className="
          text-4xl 
          md:text-5xl
          font-bold
          text-black
          mb-4
        ">
          Our Special Meals
        </h2>


        <div className="
          bg-orange-500
          w-[120px]
          h-[3px]
          rounded-full
          mb-5
        "></div>


        <p className="
          text-black
          text-lg
          mb-12
          text-center
        ">
          Fresh Food • Great Taste • Made With Love
        </p>



        <Swiper

          effect="cube"

          grabCursor={true}

          autoplay={{
            delay: 2500,
            disableOnInteraction:false,
          }}

          cubeEffect={{
            shadow:true,
            slideShadows:true,
            shadowOffset:20,
            shadowScale:0.94,
          }}

          pagination={{
            clickable:true,
          }}

          modules={[
            EffectCube,
            Pagination,
            Autoplay
          ]}

          className="mySwiper"

        >


          <SwiperSlide>
            <img
              src={burger}
              alt="Burger"
            />
          </SwiperSlide>



          <SwiperSlide>
            <img
              src={shawrma}
              alt="Shawrma"
            />
          </SwiperSlide>



          <SwiperSlide>
            <img
              src={KAKA}
              alt="Fruit"
            />
          </SwiperSlide>



          <SwiperSlide>
            <img
              src={Apple}
              alt="Apple"
            />
          </SwiperSlide>



        </Swiper>


      </div>

    </section>

  );
};


export default Slider;