import { Container, Button } from "react-bootstrap";
import { Link } from "react-router";
import { FaSpotify, FaHome } from "react-icons/fa";

const NotFound = () => {
    return (
        <Container className="text-center py-5">

            <FaSpotify size={80} className="text-success mb-4" />

            <h1 className="display-1 fw-bold">404</h1>

            <h2>Pagina non trovata</h2>

            <p className="text-secondary mb-4">
                La pagina che stai cercando non esiste.
            </p>

            <Button
                as={Link}
                to="/"
                variant="success"
                className="rounded-pill px-4"
            >
                <FaHome className="me-2" />
                Torna alla Home
            </Button>

        </Container>
    );
};

export default NotFound;