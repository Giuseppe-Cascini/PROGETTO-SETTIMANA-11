import { useState, useEffect } from "react";
import { cercaBrani } from "../services/spotiApi";
import SongCard from "./SongCard";
import { Col, Row, Spinner, Alert} from "react-bootstrap";

const SongGallery = ({ title, ricerca, limite }) => {

    const [songs, setSongs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [fetchError, setFetchError] = useState(null);

    useEffect(() => {

    const recuperaBrani = async () => {
        try {
            setIsLoading(true);
            setFetchError(null);

            const data = await cercaBrani(ricerca);

            setSongs(data);

        } catch (error) {
            setFetchError(error.message);

        } finally {
            setIsLoading(false);
        }
    };

    recuperaBrani();

}, [ricerca]);

      return (
    <section className="mb-5">
        <h2 className="mb-4">{title}</h2>

        {isLoading && (
            <div className="text-center my-4">
                <Spinner animation="border" variant="success" />
            </div>
        )}

        {fetchError && (
            <Alert variant="danger">
                {fetchError}
            </Alert>
        )}

        {!isLoading && !fetchError && (
            <Row className="g-3">
                {songs.slice(0, limite).map(song => (
                    <Col key={song.id} xs={6} md={4} lg={3}>
                        <SongCard song={song} />
                    </Col>
                ))}
            </Row>
        )}

    </section>
);
};

export default SongGallery;