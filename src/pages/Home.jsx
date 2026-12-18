import { Container } from "react-bootstrap";
import SongGallery from "../components/SongGallery";

const Home = () => {
    return (
        <Container fluid>
            <SongGallery title="Rock Classics" ricerca="Queen" limite={4} />
            <SongGallery title="Rock" ricerca="Vasco Rossi" limite={4} />
            <SongGallery title="Hip Hop" ricerca="Eminem" limite={4} />
        </Container>
    );
};

export default Home;