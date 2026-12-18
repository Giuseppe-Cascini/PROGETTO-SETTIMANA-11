import { Card, Button } from "react-bootstrap";

import {
    FaRegHeart,
    FaHeart,
    FaPlay,
    FaPause
} from "react-icons/fa";

import { useSelector, useDispatch } from "react-redux";

import {
    aggiungiPreferito,
    rimuoviPreferito
} from "../redux/slices/preferitiSlice";

import {
    selezionaBrano,
    cambiaRiproduzione
} from "../redux/slices/playerSlice";

const SongCard = ({ song }) => {

    const dispatch = useDispatch();

    // Preferiti
    const preferiti = useSelector(state => state.preferiti.brani);

    const isPreferito = preferiti.some(brano => brano.id === song.id);

    const handlePreferito = () => {
        if (isPreferito) {
            dispatch(rimuoviPreferito(song.id));
        } else {
            dispatch(aggiungiPreferito(song));
        }
    };

    // Riproduzione musicale
    const { branoCorrente, isPlaying } = useSelector(
        state => state.player
    );

    const isBranoCorrente = branoCorrente?.id === song.id;

    const handleRiproduzione = () => {
        if (isBranoCorrente) {
            dispatch(cambiaRiproduzione());
        } else {
            dispatch(selezionaBrano(song));
        }
    };

    return (
        <Card
            className="bg-transparent text-white border-0 mx-auto w-100"
            style={{ maxWidth: "230px" }}
        >

            
            <div className="position-relative">

                <Card.Img
                    variant="top"
                    src={song.album.cover_medium}
                    alt={song.album.title}
                />

                <Button
                    variant="success"
                    className="position-absolute bottom-0 end-0 m-2 rounded-circle d-flex align-items-center justify-content-center"
                    style={{ width: "45px", height: "45px" }}
                    disabled={!song.preview}
                    onClick={handleRiproduzione}
                    aria-label={isBranoCorrente && isPlaying ? "Pausa" : "Riproduci"}
                >
                    {isBranoCorrente && isPlaying ? (
                        <FaPause />
                    ) : (
                        <FaPlay />
                    )}
                </Button>

            </div>

            <Card.Body className="px-0">

                
                <div className="d-flex justify-content-between align-items-center gap-2 mb-2">

                    <Card.Title className="fs-6 mb-0">
                        {song.title}
                    </Card.Title>

                    <Button
                        variant="link"
                        className={`p-0 ${isPreferito ? "text-success" : "text-secondary"}`}
                        onClick={handlePreferito}
                    >
                        {isPreferito ? <FaHeart /> : <FaRegHeart />}
                    </Button>

                </div>

                <Card.Text className="text-secondary mb-1">
                    {song.artist.name}
                </Card.Text>

                <Card.Text className="text-secondary small mb-2">
                    {song.album.title}
                </Card.Text>

            </Card.Body>

        </Card>
    );
};

export default SongCard;