
import LandingPageImage0 from "../assets/woman_in_stall_PhotoRoom.webp";
import CarouselImage1Mobile from "../assets/palm-1185677_1920.jpg" 
import CarouselImage3Mobile from "../assets/cactus-404362_1920.jpg";
import CarouselImage2Mobile from "../assets/pexels-kathrine-birch-12892827.jpg";
import CarouselImage1 from "../assets/pexels-cottonbro-studio-4503268.webp"
import CarouselImage2 from "../assets/pexels-markus-spiske-113335.jpg";
import CarouselImage3 from "../assets/pexels-_-1105019.webp"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import "../styles/pages/landingpage.css"

export function LandingPage() {
  return (
    <>
      <div className="" id="content">
        <div
          className="grid-cols-10 gap-2 p-10 hidden sm:grid"
          id="mainsection"
        >
          <p
            className="xl:text-[94px] lg:text-[64px] text-white leading-25 text-[45px] self-auto text-center col-span-10 md:col-span-4"
            id="catchy-title"
          >
            Green Your Space with Our Lush Collection of Plants :)
          </p>

          <img
            src={LandingPageImage0}
            className="w-full col-span-10 md:col-span-6"
            aria-label="landing page image"
          />
        </div>
        <Carousel
          opts={{
            align: "center",
            loop: true,
            dragFree: true,
            skipSnaps: false,
          }}
          className="sm:display"
        >
          <CarouselContent>
            <CarouselItem>
              <img
                src={CarouselImage1}
                aria-label="man potting a plant"
                className="aspect-video"
              />
            </CarouselItem>
            <CarouselItem>
              <img
                src={CarouselImage2}
                aria-label="man potting a plant"
                className="aspect-video"
              />
            </CarouselItem>
            <CarouselItem>
              <img
                src={CarouselImage3}
                aria-label="an assortment of semi-potted green plants"
                className="aspect-video"
              />
            </CarouselItem>
          </CarouselContent>
        </Carousel>
        {/* <div className="d-lg-none align-items-center p-0">
          <div
            id="main_slideshow"
            className="LandingPage slide p-0"
            data-bs-ride="LandingPage"
          >
            <div className="LandingPage-indicators">
              <button
                type="button"
                data-bs-target="#main_slideshow"
                data-bs-slide-to="0"
                className="active"
                aria-current="true"
                aria-label="Slide 1"
              ></button>
              <button
                type="button"
                data-bs-target="#main_slideshow"
                data-bs-slide-to="1"
                aria-label="Slide 2"
              ></button>
              <button
                type="button"
                data-bs-target="#main_slideshow"
                data-bs-slide-to="2"
                aria-label="Slide 3"
              ></button>
            </div>
            <div className="LandingPage-inner" data-bs-target="3000">
              <div className="LandingPage-item active">
                <picture>
                  <source
                    srcSet={LandingPageImage3}
                    media="(max-width:576px)"
                  />
                  <source
                    srcSet={LandingPageImage1}
                    aria-label="Flowers"
                    style={{ width: "auto" }}
                  />
                  <img
                    src={LandingPageImage1}
                    aria-label="Flowers"
                    style={{ width: "100%", height: "60%" }}
                    className="d-block w-100"
                  />
                </picture>
                <div className="LandingPage-caption">
                  <h5 className="display-1">Supreme quality</h5>
                </div>
              </div>
              <div className="LandingPage-item">
                <picture>
                  <source
                    srcSet={LandingPageImage2}
                    media="(max-width:576px)"
                  />
                  <source
                    srcSet={LandingPageImage1}
                    aria-label="Flowers"
                    style={{ width: "auto" }}
                  />
                  <img
                    src={LandingPageImage1}
                    aria-label="Flowers"
                    style={{ width: "100%", height: "60%" }}
                    className="d-block w-100"
                  />
                </picture>
                <div className="LandingPage-caption">
                  <h5 className="display-1">No pesticides used</h5>
                </div>
              </div>
              <div className="LandingPage-item">
                <picture>
                  <source srcSet={CarouselImage1} media="(max-width:576px)" />
                  <source
                    srcSet={CarouselImage2}
                    aria-label="Flowers"
                    style={{ width: "auto" }}
                  />
                  <img
                    src={CarouselImage2}
                    aria-label="Flowers"
                    style={{ width: "100", height: "60%" }}
                    className="d-block w-100"
                  />
                </picture>
                <div className="LandingPage-caption">
                  <h5 className="display-1">100% organic</h5>
                </div>
              </div>
            </div>
          </div>
        </div> */}
      </div>
      <div className="container-fluid d-none p-5 d-md-flex organic">
        <div className="row">
          <div className="col-md-3 align-content-center my-auto reveal leftimg"></div>
          <div className="col-md-6 align-content-center align-self-center">
            <h1
              className="display-2 align-content-center plant text-center
                reveal up fw-bold"
            >
              All Organically Grown
            </h1>
          </div>
          <div className="col-md-3 align-content-center d-none d-md-flex reveal rightimg"></div>
        </div>
      </div>
      <div className="container-fluid px-0 mb-5 body-card position-relative">
        <div className="container-fluid p-0 m-0 reveal up">
          <div className="container-fluid p-0 m-0 position-relative review">
            <img
              src="../pictures/web-collage.webp"
              className="w-100"
              style={{ filter: "brightness(0.3)" }}
              aria-label=""
              srcSet=""
            ></img>

            <p
              className="fs-1 fw-lighter text-wrap text-center p-2 m-0 position-absolute top-50 text-white start-50 translate-middle"
              id="review-title"
            >
              1000+ Reviews of Happy Customers :)
            </p>
          </div>
        </div>
      </div>
      <div className="container-fluid ">
        <div className="row">
          <div className="col-md-7 text-center align-self-center">
            <h1 className="display-1 align-content-center reveal certified up fw-bold">
              ISO 9001 Certified
            </h1>
          </div>
          <div className="col-md-5 certifiedpic">
            <img
              src="../pictures/ISO certified.png"
              className="img-fluid w-75 d-block mx-auto reveal rightimg"
              aria-label="ISO certification"
            ></img>
          </div>
        </div>
      </div>
    </>
  );
}
