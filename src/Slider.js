import React, { useState, useEffect } from "react";
import image1 from "./image/image1.PNG";
import image2 from "./image/photo-1618773928121-c32242e63f39.avif";
import image3 from "./image/premium_photo-1661929519129-7a76946c1d38.avif";
import image4 from "./image/premium_photo-1661964301291-75df9dd37f23.avif";
import image5 from "./image/premium_photo-1676321688630-9558e7d2be10.avif";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";

const images = [image1, image2, image3, image4, image5];

const Slider = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [progress, setProgress] = useState(0); // 0-100

  // +5% per second; when it reaches 100 go to the next image
  useEffect(() => {
    if (progress >= 100) {
      setProgress(0);
      setCurrentImage((c) => (c + 1) % images.length);
      return;
    }
    const t = setTimeout(() => setProgress((p) => p + 5), 1000);
    return () => clearTimeout(t);
  }, [progress]);

  const handleNext = () => {
    setProgress(0);
    setCurrentImage((c) => (c + 1) % images.length);
  };

  const handlePrevious = () => {
    setProgress(0);
    setCurrentImage((c) => (c - 1 + images.length) % images.length);
  };

  return (
    <div id="slider-image-container">
      <div id="slider-body">
        <button
          onClick={handlePrevious}
          className="slider-btn-left"
          aria-label="Previous image"
        >
          <FaAngleLeft style={{ color: "#AAAAAA", fontSize: "24px" }} />
        </button>

        <div id="slider-img-div">
          <img
            src={images[currentImage]}
            alt={`Slide ${currentImage + 1}`}
            id="slider-img"
          />
        </div>

        <button
          onClick={handleNext}
          className="slider-btn-right"
          aria-label="Next image"
        >
          <FaAngleRight style={{ color: "#AAAAAA", fontSize: "24px" }} />
        </button>
      </div>

      <div className="slider-progress">
        {images.map((_, index) => (
          <div key={index} className="slider-progress-bar">
            {index === currentImage && (
              <div
                className="slider-progress-fill"
                style={{
                  width: `${progress}%`,
                  transition: progress === 0 ? "none" : "width 1s linear",
                }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Slider;
