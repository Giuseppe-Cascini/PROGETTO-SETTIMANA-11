import { Container } from "react-bootstrap";
import { useParams } from "react-router";
import SongGallery from "../components/SongGallery";

const Risultati = () => {

    const { ricerca } = useParams();

    return (
        <Container fluid>
            <SongGallery
                title={`Risultati per: ${ricerca}`}
                ricerca={ricerca}
            />
        </Container>
    );
};

export default Risultati;