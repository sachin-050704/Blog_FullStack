import { useEffect, useState } from "react";
import Header from "../Global/Header/Header";
import { Container, Row, Col } from "react-bootstrap";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";





const UpdateBlog = () => {
    const { id } = useParams();
    const [blog_title, setTitle] = useState("");
    const [blog_desc, setDesc] = useState("");
    const [blog_cat, setCategory] = useState("");
    const [blog_author, setAuthor] = useState("");
    const [blog_img, setImage] = useState("");
    const [msg, setMsg] = useState("");
    const [categoryList, setCategoryList] = useState([]);

    useEffect(() => {
        fetch("http://127.0.0.1:8001/blogs/")
            .then(res => res.json())
            .then(data => {
                const find = data.find((item) => item.id == id)
                setTitle(find.blog_title);
                setDesc(find.blog_desc);
                setCategory(find.blog_cat);
                setAuthor(find.blog_author);
            })
            .catch(err => console.error(err))
    }, [])

    const [blog, setBlog] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://127.0.0.1:8001/category/")
            .then(res => res.json())
            .then(data => {
                setCategoryList(data)
            })
            .catch(err => console.error(err))
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData();
        formData.append("blog_title", blog_title);
        formData.append("blog_desc", blog_desc);
        formData.append("blog_cat", blog_cat);
        formData.append("blog_author", blog_author);
        if (blog_img) {
            formData.append("blog_img", blog_img);
        }

        try {
            const res = await axios.patch(
                `http://127.0.0.1:8001/blogupd/${id}`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            );
            console.log(res.data)
            setMsg(res.data.message)
            navigate(`/detail/${blog_title}`)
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
                        <label className="form-label">Blog Title</label>
                        <input
                            type="text"
                            name="blog_title"
                            className="form-control"
                            value={blog_title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Description</label>
                        <textarea
                            name="blog_desc"
                            className="form-control"
                            rows="4"
                            value={blog_desc}
                            onChange={(e) => setDesc(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Category</label>
                        <select
                            name="blog_cat"
                            className="form-select"
                            value={blog_cat}
                            onChange={(e) => setCategory(e.target.value)}
                            required
                        >
                            <option value="">Select Category</option>
                            {categoryList && (categoryList.map((catlist, index) => (
                                <option key={index} value={catlist.id}>{catlist.cat_name}</option>
                            )))}
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Author</label>
                        <input
                            type="text"
                            name="blog_author"
                            className="form-control"
                            value={blog_author}
                            onChange={(e) => setAuthor(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Blog Image</label>
                        <input
                            type="file"
                            name="blog_img"
                            className="form-control"
                            onChange={(e) => setImage(e.target.files[0])}
                        />
                    </div>

                    <div className="text-center">
                        <button className="btn btn-primary" onClick={() => navigate(`/detail/${blog_title}`)}>Cancel</button>
                        <button type="submit" className="btn btn-success" style={{ marginLeft: "10px" }}>
                            Update Blog
                        </button>
                    </div>
                </form>
            </Container>
        </>
    )
}

export default UpdateBlog;