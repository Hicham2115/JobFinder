import { Button, Container } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { FreeMode, Pagination } from "swiper/modules";
import { Link } from "react-router-dom";

function Services() {
  return (
    <Container>
      <h2 className="text-4xl font-bold text-center mt-10 mb-10">
        Trending Services
      </h2>
      <p className="text-center text-lg text-gray-600 max-w-[600px] mx-auto -mt-6 mb-8">
        Search all the open positions on the web. Get your own personalized
        salary estimate. Read reviews on over 30000+ companies worldwide.
      </p>
      <Swiper
        style={{ marginTop: "50px" }}
        slidesPerView={"auto"} // Automatically fit based on slide width
        spaceBetween={20} // Small gap between slides
        freeMode={true}
        pagination={{
          clickable: true,
        }}
        modules={[FreeMode, Pagination]}
        className="mySwiper"
      >
        {[
          {
            src: "https://jobnova-shreethemes.vercel.app/static/media/01.505f19f275234d37ae32.jpg",
            title: "Product & Branding Design",
          },
          {
            src: "https://jobnova-shreethemes.vercel.app/static/media/02.b483e9502d81d8a68583.jpg",
            title: "Digital Marketing",
          },
          {
            src: "https://jobnova-shreethemes.vercel.app/static/media/03.c538ca3b9bc8f2a5378d.jpg",
            title: "SEO Optimization",
          },
          {
            src: "https://jobnova-shreethemes.vercel.app/static/media/04.411571f01d1c369b26cf.jpg",
            title: "Web Development",
          },
          {
            src: "https://jobnova-shreethemes.vercel.app/static/media/05.5b3d1c4f08cc1fa2f8a4.jpg",
            title: "Content Writing",
          },
          {
            src: "https://jobnova-shreethemes.vercel.app/static/media/06.296e0ddb4aa6faa9d579.jpg",
            title: "UI/UX Design",
          },
        ].map(({ src, title }, index) => (
          <SwiperSlide
            key={index}
            style={{ width: 250, display: "flex", justifyContent: "center" }}
          >
            <div className="relative w-full rounded-lg overflow-hidden cursor-pointer">
              <img src={src} alt={title} className="rounded-lg w-full block" />
              <div
                className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-lg"
                style={{ backgroundColor: "rgba(0, 0, 0, 0.26)" }}
              ></div>
              <h1 className="text-xl font-bold absolute bottom-5 left-1/2 transform -translate-x-1/2 text-white pointer-events-none select-none">
                {title}
              </h1>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="flex flex-col lg:flex-row items-center justify-center gap-10 px-4 lg:px-20 mt-10">
        <div className="relative flex-shrink-0">
          <img
            src="https://jobnova-shreethemes.vercel.app/static/media/ab01.016884c7bf778010e79c.jpg"
            className="rounded-lg w-[300px] sm:w-[400px] mx-auto lg:mx-0"
            alt=""
          />
        </div>
        <div className="max-w-xl">
          <h1 className="text-3xl sm:text-4xl font-bold mb-6">
            Millions of jobs. Find the one that's right for you.
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Search all the open positions on the web. Get your own personalized
            salary estimate. Read reviews on over 30000+ companies worldwide.
          </p>
          <ul>
            {[
              "Digital Marketing Solutions for Tomorrow",
              "Our Talented & Experienced Marketing Agency",
              "Create your own skin to match your brand",
            ].map((text, index) => (
              <li key={index} className="text-[20px] pb-2 flex items-start">
                <i
                  className="bx bx-badge-check mr-2"
                  style={{ color: "blue", fontSize: "20px" }}
                ></i>
                {text}
              </li>
            ))}
          </ul>
          <Button
            variant="contained"
            sx={{
              fontSize: "1rem",
              mt: 4,
              width: { xs: "100%", sm: "60%", md: "50%" },
              bgcolor: "primary.main",
              color: "white",
              fontWeight: "bold",
              borderRadius: 2,
              py: 1.5,
              boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
              transition: "background-color 0.3s ease",
              "&:hover": {
                bgcolor: "primary.dark",
                boxShadow: "0 6px 12px rgba(0, 0, 0, 0.3)",
              },
            }}
          >
            <Link to="/about">About us !</Link>
          </Button>
        </div>
      </div>
    </Container>
  );
}

export default Services;
