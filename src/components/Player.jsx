import { Container, Row, Col, Button, ProgressBar, Image } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { useRef, useState, useEffect } from "react";

import {
    cambiaRiproduzione,
    setIsPlaying
} from "../redux/slices/playerSlice";

import {
    FaRandom,
    FaStepBackward,
    FaPlay,
    FaPause,
    FaStepForward,
    FaRedo
} from "react-icons/fa";

const Player = () => {

    const dispatch = useDispatch();

    
    const { branoCorrente: brano, isPlaying } = useSelector(
        state => state.player
    );

    const audioRef = useRef(null);

    const [tempoCorrente, setTempoCorrente] = useState(0);
    const [durata, setDurata] = useState(0);
    const [ripeti, setRipeti] = useState(false);

    
    const handlePlay = () => {
        dispatch(cambiaRiproduzione());
    };

   
    useEffect(() => {
        const audio = audioRef.current;

        if (!audio || !brano?.preview) return;

        let annullato = false;

        if (isPlaying) {
            audio.play().catch(error => {
                if (!annullato) {
                    console.error("Errore nella riproduzione", error);
                    dispatch(setIsPlaying(false));
                }
            });
        } else {
            audio.pause();
        }

        return () => {
            annullato = true;
        };

    }, [brano, isPlaying, dispatch]);

    const formattaTempo = (secondi) => {
        if (!Number.isFinite(secondi)) return "0:00";

        const minuti = Math.floor(secondi / 60);
        const sec = Math.floor(secondi % 60);

        return `${minuti}:${String(sec).padStart(2, "0")}`;
    };

    return (
        <Container fluid as="footer"
            className="bg-dark border-top border-secondary py-3 sticky-bottom">

            <audio
                ref={audioRef}
                src={brano?.preview}
                loop={ripeti}
                onEnded={() => dispatch(setIsPlaying(false))}
                onLoadStart={() => {
                    setTempoCorrente(0);
                    setDurata(0);
                }}
                onTimeUpdate={() =>
                    setTempoCorrente(audioRef.current.currentTime)
                }
                onLoadedMetadata={() =>
                    setDurata(audioRef.current.duration)
                }
            />

            <Row className="align-items-center g-3">

                
                <Col xs={12} md={3}>
                    {brano && (
                        <div className="d-flex align-items-center gap-2">
                            <Image
                                src={brano.album.cover_small}
                                alt={brano.album.title}
                                width={50}
                                rounded
                            />

                            <div>
                                <div className="text-white small fw-bold">
                                    {brano.title}
                                </div>

                                <div className="text-secondary small">
                                    {brano.artist.name}
                                </div>
                            </div>
                        </div>
                    )}
                </Col>

                
                <Col xs={12} md={6}>

                    <Row className="justify-content-center">
                        <Col xs="auto"
                            className="d-flex align-items-center gap-3">

                            <Button
                                variant="link"
                                className="text-secondary p-0"
                                disabled
                            >
                                <FaRandom />
                            </Button>

                            <Button
                                variant="link"
                                className="text-light p-0"
                                disabled
                            >
                                <FaStepBackward />
                            </Button>

                            <Button
                                variant="light"
                                className="rounded-circle"
                                onClick={handlePlay}
                                disabled={!brano?.preview}
                                aria-label={isPlaying ? "Pausa" : "Riproduci"}
                            >
                                {isPlaying ? <FaPause /> : <FaPlay />}
                            </Button>

                            <Button
                                variant="link"
                                className="text-light p-0"
                                disabled
                            >
                                <FaStepForward />
                            </Button>

                            <Button
                                variant="link"
                                className={`p-0 ${ripeti ? "text-success" : "text-secondary"}`}
                                onClick={() => setRipeti(!ripeti)}
                            >
                                <FaRedo />
                            </Button>

                        </Col>
                    </Row>

                    <Row className="justify-content-center align-items-center mt-3">

                        <Col xs="auto" className="small text-secondary">
                            {formattaTempo(tempoCorrente)}
                        </Col>

                        <Col xs={7}>
                            <ProgressBar
                                now={durata > 0 ? (tempoCorrente / durata) * 100 : 0}
                                variant="success"
                                style={{ height: "4px" }}
                            />
                        </Col>

                        <Col xs="auto" className="small text-secondary">
                            {formattaTempo(durata)}
                        </Col>

                    </Row>

                </Col>

            </Row>

        </Container>
    );
};

export default Player;