import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Keyboard, Mousewheel, Autoplay } from "swiper/modules";
import "swiper/css";
import { FaQuoteLeft } from "react-icons/fa";
import ReactStars from "react-rating-stars-component";
import { blogs, comments } from "./homepics/pics";
import "./index.css";

/* ---------- Blog slider ---------- */
const ActiveSlider = () => {
  return (
    <div className="active-slider-main">
      <Swiper
        modules={[Keyboard, Mousewheel, Autoplay]}
        slidesPerView={1.1}
        spaceBetween={20}
        keyboard={{ enabled: true }}
        mousewheel={{ forceToAxis: true }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        // Swiper breakpoints are MIN-widths: small screens use the base values above
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 30 },
          1024: { slidesPerView: 3, spaceBetween: 50 },
        }}
      >
        {blogs.map((blog) => (
          <SwiperSlide key={blog.id}>
            <div className="active-slider-subdiv">
              <div className="blog-img-container">
                <img src={blog.image} alt={blog.text} className="blog-img" />
              </div>
              <h3 className="blog-text">{blog.text}</h3>
              <div className="active-slider-btn-main">
                <button className="activeSlider-btn">Read Now</button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

/* ---------- Read more / less (defined OUTSIDE CommentSlider so it doesn't remount) ---------- */
const ReadMoreLess = ({ text, wordLimit = 35 }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const words = text.split(" ");
  const isTruncated = words.length > wordLimit;

  return (
    <div>
      <p className="comment-text">
        {isExpanded || !isTruncated
          ? text
          : words.slice(0, wordLimit).join(" ") + "..."}
      </p>
      {isTruncated && (
        <button
          type="button"
          className="read-more-btn"
          onClick={() => setIsExpanded((v) => !v)}
        >
          {isExpanded ? "Read Less" : "Read More"}
        </button>
      )}
    </div>
  );
};

/* ---------- Testimonials slider ---------- */
export const CommentSlider = () => {
  return (
    <div className="comment-slider-main">
      <Swiper
        modules={[Keyboard, Mousewheel, Autoplay]}
        slidesPerView={1}
        spaceBetween={20}
        autoHeight
        keyboard={{ enabled: true }}
        mousewheel={{ forceToAxis: true }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
      >
        {comments.map((comment) => (
          <SwiperSlide key={comment.id}>
            <div className="comment-slider-II-subdiv">
              <FaQuoteLeft
                style={{
                  width: "60px",
                  height: "37px",
                  color: "rgba(255, 199, 0, 0.4)",
                }}
              />
              <ReadMoreLess text={comment.text} />
              <hr />
              <div className="comment-author-row">
                <div className="comment-author">
                  <div className="comment-img-container">
                    <img
                      src={comment.image}
                      alt={comment.name}
                      className="comment-img"
                    />
                  </div>
                  <h4 className="comment-name">{comment.name}</h4>
                </div>
                <ReactStars
                  count={5}
                  value={comment.rating}
                  size={24}
                  activeColor="#ffd700"
                  isHalf={true}
                  edit={false}
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ActiveSlider;
