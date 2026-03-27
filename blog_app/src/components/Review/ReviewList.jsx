import classes from './ReviewList.module.css';
import { FaStar, FaAngleLeft, FaAngleRight } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import { useEffect, useState, useRef } from "react";
import Star from '../Global/Star/Star';

const ReviewList = ({ id }) => {
    const [recent, setRecent] = useState([]);
    const [review, setReview] = useState([]);
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    console.log(id)

    useEffect(() => {
        fetch("http://127.0.0.1:8001/blogs/")
            .then(res => res.json())
            .then(data => {
                setRecent(data)
            })
            .catch(err => console.error(err));
    }, []);

    useEffect(() => {
        const used = recent.find((q) => q.id === Number(id));
        const reviews = used?.reviews || [];
        setReview(reviews);
    }, [recent, id]);

    return (
        <div className="container mt-4 position-relative">

            <div ref={prevRef} className={classes.prevArrow}>
                <FaAngleLeft />
            </div>
            <div ref={nextRef} className={classes.nextArrow}>
                <FaAngleRight />
            </div>

            {review.length > 0 && (
                <Swiper
                    modules={[Navigation, Autoplay]}
                    spaceBetween={20}
                    slidesPerView={3}
                    loop={true}

                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false
                    }}

                    onBeforeInit={(swiper) => {
                        swiper.params.navigation.prevEl = prevRef.current;
                        swiper.params.navigation.nextEl = nextRef.current;
                    }}

                    navigation={{
                        prevEl: prevRef.current,
                        nextEl: nextRef.current
                    }}

                    pauseOnMouseEnter={true}

                    breakpoints={{
                        1024: { slidesPerView: 3 },
                        768: { slidesPerView: 2 },
                        480: { slidesPerView: 1 }
                    }}
                >
                    {review.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div className={classes.reviewlist}>

                                <div className="d-flex justify-content-between">
                                    <h5>{item?.review_name}</h5>

                                    <div>
                                        <Star rating={item?.review_rating} />
                                    </div>
                                </div>

                                <p>{item?.review_msg}</p>

                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            )}
        </div>
    );
};

export default ReviewList;