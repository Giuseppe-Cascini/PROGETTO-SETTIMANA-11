import { Container, Row, Col, Nav, Badge } from "react-bootstrap";
import { NavLink } from "react-router";
import { useSelector } from "react-redux";
import SearchBar from "./SearchBar";

const MobileHeader = () => {

    const preferiti = useSelector(state => state.preferiti.brani);

    return (
        <Container fluid as="nav" className="bg-black py-3">
            <Row className="align-items-center g-2">

                <Col xs="auto">
                    <Nav className="justify-content-center">

                        <Nav.Link as={NavLink} to="/" className="text-secondary">
                            Home
                        </Nav.Link>

                        <Nav.Link as={NavLink} to="/preferiti" className="text-secondary d-flex align-items-center">
                            Preferiti

                            <Badge bg="success" pill className="ms-2">
                                {preferiti.length}
                            </Badge>

                        </Nav.Link>

                    </Nav>
                </Col>

                <Col>
                    <SearchBar />
                </Col>

            </Row>
        </Container>
    );
};

export default MobileHeader;