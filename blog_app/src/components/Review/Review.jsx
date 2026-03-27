import { useEffect, useState } from "react";
import Header from "../Global/Header/Header";
import { Container, Row, Col } from "react-bootstrap";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";





const Review = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [revName, setRevName] = useState([]);

    useEffect(() => {
        fetch("http://127.0.0.1:8001/blogs/")
            .then(res => res.json())
            .then(data => {
                const find = data.find((item) => item.id == id)
                setRevName(find.blog_title)
            })
            .catch(err => console.error(err))
    }, [])

    const [review_name, setName] = useState("");
    const [review_rating, setRating] = useState("");
    const [review_msg, setMessage] = useState("");
    const [msg, setMsg] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData();
        formData.append("blog", id);
        formData.append("review_name", review_name);
        formData.append("review_rating", review_rating);
        formData.append("review_msg", review_msg);

        try {
            const res = await axios.post(
                "http://127.0.0.1:8001/reviewadd/",
                formData
            );
            console.log(res.data)
            setMsg(res.data.message)
            navigate(`/detail/${revName}`)
        } catch (error) {
            console.log(error)
            setMsg(error)
        }
    }

    return (
        <>
            <Header />
            <Container style={{ padding: "40px" }}>
                <form className="card p-4 shadow" method="POST" encType="multipart/form-data" onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label className="form-label">Name</label>
                        <input
                            type="text"
                            name="review_name"
                            className="form-control"
                            value={review_name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Rating (upto 10)</label>
                        <input
                            type="number"
                            name="review_rating"
                            className="form-control"
                            rows="4"
                            value={review_rating}
                            onChange={(e) => setRating(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Message</label>
                        <textarea
                            type="text"
                            name="review_msg"
                            className="form-control"
                            value={review_msg}
                            onChange={(e) => setMessage(e.target.value)}
                            required
                        />
                    </div>

                    <div className="text-center">
                        <button className="btn btn-primary" onClick={() => navigate(`/detail/${revName}`)}>Cancel</button>
                        <button type="submit" className="btn btn-success" style={{ marginLeft: "10px" }}>
                            Add Review
                        </button>
                    </div>

                </form>

            </Container>
        </>
    )
}

export default Review;