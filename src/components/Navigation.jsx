import { Container, Row, Col, Nav } from "react-bootstrap";

const Navigation = () => {
    return (
        <Container fluid as="nav" className="py-3">
            <Row>
                <Col xs={12}>
                    <Nav className="justify-content-center gap-lg-4 small fw-bold">

                        <Nav.Link className="text-secondary">
                            TRENDING
                        </Nav.Link>

                        <Nav.Link className="text-secondary">
                            PODCAST
                        </Nav.Link>

                        <Nav.Link className="text-secondary">
                            MOODS AND GENRES
                        </Nav.Link>

                        <Nav.Link className="text-secondary">
                            NEW RELEASES
                        </Nav.Link>

                        <Nav.Link className="text-secondary">
                            DISCOVER
                        </Nav.Link>

                    </Nav>
                </Col>
            </Row>
        </Container>
    );
};

export default Navigation;