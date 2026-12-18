import { Container, Row, Col, Button, Nav, Badge } from "react-bootstrap";
import { FaSpotify, FaHome, FaHeart } from "react-icons/fa";
import { Link, NavLink } from "react-router";
import SearchBar from "./SearchBar";
import { useSelector } from "react-redux";

const Sidebar = () => {
    const preferiti = useSelector(state => state.preferiti.brani);
    return (
        <Container
            fluid
            as="aside"
            className="d-flex flex-column bg-black vh-100 p-3 sticky-top"
        >

            <Row>
                <Col xs={12}>

                    <Link to="/" className="d-flex align-items-center gap-2 text-white mb-4 text-decoration-none">
                        <FaSpotify size={35} />
                        <h3 className="mb-0">Spotify</h3>
                    </Link>


                    <Nav className="flex-column mb-3">
                        <Nav.Link as={NavLink} to="/" className="text-secondary px-0">
                            <FaHome className="me-2" />
                            Home
                        </Nav.Link>

                        <Nav.Link as={NavLink} to="/preferiti" className="text-secondary px-0 d-flex align-items-center">
                            <FaHeart className="me-2" />
                            Preferiti
                            <Badge bg="success" pill className="ms-2">
                                {preferiti.length}
                            </Badge>
                        </Nav.Link>
                    </Nav>

                    <SearchBar />

                </Col>
            </Row>


            <Row className="mt-auto">
                <Col xs={12} className="d-flex flex-column gap-3">

                    <Button variant="light" className="rounded-pill">
                        Sign Up
                    </Button>

                    <Button variant="outline-light" className="rounded-pill">
                        Login
                    </Button>

                    <div className="text-center text-secondary small">
                        Cookie Policy | Privacy
                    </div>

                </Col>
            </Row>
        </Container>
    );
};

export default Sidebar;