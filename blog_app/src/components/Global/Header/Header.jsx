import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { RiLogoutCircleRLine } from "react-icons/ri";
import logo from '../../../assets/Images/logo.png';
import { useNavigate } from 'react-router-dom';

function Header() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("username");
        navigate("/login")
    }

    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                <Navbar.Brand href="/home" className='d-flex align-items-end'>
                    <img src={logo} alt="" />
                    <h3>Blog</h3>
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto w-100">
                        <Nav.Link href="/home">Home</Nav.Link>
                        <Nav.Link href="/add">Add Blog</Nav.Link>
                        <div className='d-flex align-items-center gap-1' onClick={handleLogout} style={{cursor:"pointer"}}>
                            <span><RiLogoutCircleRLine /></span>
                            <p className='p-0 m-0'>Logout</p>
                        </div>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Header;