import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface ProjectGalleryProps {
  images: readonly string[];
  title: string;
}

export const ProjectGallery = ({ images, title }: ProjectGalleryProps) => (
  <Swiper
    modules={[Navigation, Pagination]}
    spaceBetween={20}
    pagination={{ clickable: true }}
    navigation={true}
    className="rounded-[1.5rem] overflow-hidden shadow-lg aspect-video w-full"
  >
    {images.map((src, idx) => (
      <SwiperSlide key={src}>
        <div className="relative w-full h-full">
          <Image
            src={src}
            alt={`${title} screenshot ${idx}`}
            fill
            className="object-cover"
          />
        </div>
      </SwiperSlide>
    ))}
  </Swiper>
);
