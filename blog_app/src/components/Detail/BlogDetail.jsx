import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../Global/Header/Header";
import axios from "axios";
import classes from './BlogDetail.module.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React from "react";
import Slider from "react-slick";
import ReviewList from "../Review/ReviewList";





const BlogDetail = () =>{
    const { name } = useParams()
    console.log(name)
    const navigate = useNavigate();

    const [blog, setBlog] = useState([]);

    useEffect(()=>{
        fetch("http://127.0.0.1:8001/blogs/")
        .then(res=>res.json())
        .then(data=>{
            const find = data.find((item) => item.blog_title == name)
            setBlog(find)
        })
        .catch(err=>console.error(err))
    },[])
    console.log(blog)

    const handleBlogDelete = async (id) =>{
        const confirmDel = window.confirm("Are you sure?")
        if(!confirmDel){
            return
        }

        try{
            await axios.delete(`http://127.0.0.1:8001/blogdel/${id}`);
            navigate("/home")
            console.log("Blog Deleted Successfully")
        } catch(err){
            console.log(err)
        }
    }

    return(
        <>
        <Header/>
        <div className={classes.container}>
      <img src={`http://127.0.0.1:8001/${blog.blog_img}`} alt={blog.title} className={classes.image} />

      <h1 className={classes.title}>{blog.blog_title}</h1>
      <p>{blog.blog_desc}</p>

      <div className={classes.meta}>
        <span>✍️ {blog.blog_author}</span>
        <span>📅 {blog.created_at}</span>
      </div>

      <p className={classes.desc}>{blog.desc}</p>

      <div className={classes.reviewBox}>
        <div className="d-flex justify-content-between">
            <h3>Review</h3>
            <button className="p-0 m-0 border-0" onClick={()=> navigate(`/review/${blog.id}`)}>Add Review +</button>
        </div>
        <div>
            <ReviewList id={blog.id}/>
        </div>
      </div>

      <div className="text-center p-2">
        <button className="btn btn-primary" onClick={()=> navigate(`/update/${blog.id}`)}>Update</button>
        <button className="btn btn-danger" style={{marginLeft:"10px"}} onClick={()=> handleBlogDelete(blog.id)}>Delete</button>
      </div>
    </div>
        </>
    )
}

export default BlogDetail;