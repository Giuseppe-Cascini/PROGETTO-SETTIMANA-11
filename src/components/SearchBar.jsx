import { useState } from "react";
import { Form, InputGroup, Button } from "react-bootstrap";
import { useNavigate } from "react-router";

const SearchBar = () => {

    const [ricerca, setRicerca] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (ricerca.trim().length >= 3) {
            navigate(`/search/${encodeURIComponent(ricerca.trim())}`);
        }
    };

    return (
        <Form onSubmit={handleSubmit}>
            <InputGroup size="sm">

                <Form.Control
                    type="search"
                    placeholder="Cerca(minimo 3 caratteri)..."
                    className="bg-dark text-light"
                    data-bs-theme="dark"
                    value={ricerca}
                    onChange={(e) => setRicerca(e.target.value)}
                />

                <Button
                    type="submit"
                    variant="outline-secondary"
                    disabled={ricerca.trim().length < 3}
                >
                    GO
                </Button>

            </InputGroup>
        </Form>
    );
};

export default SearchBar;