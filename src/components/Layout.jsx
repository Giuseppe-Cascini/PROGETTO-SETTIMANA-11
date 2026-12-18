import { Container, Row, Col } from "react-bootstrap";
import Sidebar from "./Sidebar";
import MobileHeader from "./MobileHeader";
import Navigation from "./Navigation";
import Player from "./Player";
import { Outlet } from "react-router";

const Layout = () => {
    return (
        <Container fluid className="p-0">
            <Row className="g-0 min-vh-100">

                
                <Col lg={2} className="d-none d-lg-block">
                    <Sidebar />
                </Col>

                
                <Col xs={12} lg={10} className="bg-dark text-white d-flex flex-column min-vh-100">

                    
                    <div className="d-lg-none">
                        <MobileHeader />
                    </div>
                        <Navigation/>
                    <Container fluid as= "main" className="p-4 flex-grow-1">
                        <Outlet/>
                    </Container>
                    <Player/>

                </Col>

            </Row>
        </Container>
    );
};

export default Layout;