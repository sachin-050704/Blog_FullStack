import { Container, Row, Col } from "react-bootstrap";
import classes from './Home.module.css';
import Header from "../Global/Header/Header";
import pic from '../../assets/Images/img1.jpg';
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";




const Home = () => {
    const [blog, setBlog] = useState([]);
    const navigate = useNavigate();

    useEffect(()=>{
        fetch("http://127.0.0.1:8001/blogs/")
        .then(res=>res.json())
        .then(data=>{
            setBlog(data)
        })
        .catch(err=>console.error(err))
    },[])
    console.log(blog)

    return (
        <>
            <Header />
            <Container className="py-4">
                <Row>
                    {blog && (blog.map((item,index)=>(
                        <Col lg={4} md={6} xs={12} key={index} style={{margin:"10px 0"}}>
                        <div className={classes.homeBox}>
                            <img src={`http://127.0.0.1:8001/${item.blog_img}`} alt="" />
                            <div className={classes.homeText}>
                                <h4>{item.blog_title}</h4>
                                <p className="text-truncate">{item.blog_desc}</p>
                                <div className="d-flex justify-content-between align-items-center">
                                    <h6>By {item.blog_author}</h6>
                                    <button className="btn btn-primary" onClick={()=>navigate(`/detail/${item.blog_title}`)}>Read More...</button>
                                </div>
                            </div>
                        </div>
                    </Col>
                    )))}
                </Row>
            </Container>
        </>
    )
}

export default Home;