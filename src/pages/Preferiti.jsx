import { Container, Row, Col, Button, Alert } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { svuotaPreferiti } from "../redux/slices/preferitiSlice";
import SongCard from "../components/SongCard";

const Preferiti = () => {

    const preferiti = useSelector(state => state.preferiti.brani);
    const dispatch = useDispatch();

    return (
        <Container fluid>

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Preferiti ({preferiti.length})</h2>

                <Button
                    variant="outline-danger"
                    disabled={preferiti.length === 0}
                    onClick={() => dispatch(svuotaPreferiti())}
                >
                    Svuota preferiti
                </Button>
            </div>

            {preferiti.length === 0 ? (
                <Alert variant="secondary">
                    Non hai ancora aggiunto brani ai preferiti.
                </Alert>
            ) : (
                <Row className="g-3">
                    {preferiti.map(song => (
                        <Col key={song.id} xs={6} md={4} lg={3}>
                            <SongCard song={song} />
                        </Col>
                    ))}
                </Row>
            )}

        </Container>
    );
};

export default Preferiti;