
import { useState } from "react";
import { useRouter } from "next/router";
import { Card, Form, Alert, Button } from "react-bootstrap";
import { useAtom } from "jotai";
import { favouritesAtom } from "../store";
import { authenticateUser } from "../lib/authenticate";
import { getFavourites } from "../lib/userData";

export default function Login() {
    const router = useRouter();

    const [user, setUser] = useState("");
    const [password, setPassword] = useState("");
    const [warning, setWarning] = useState("");

    const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);

    async function updateAtom() {
        setFavouritesList(await getFavourites());
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            await authenticateUser(user, password);
            await updateAtom();
            router.push("/");
        } catch (err) {
            setWarning(err.message);
        }
    }

    return (
        <>
            <Card bg="light">
                <Card.Body>
                    <h2>Login</h2>
                    Log in to your account:
                </Card.Body>
            </Card>

            <br />

            <Form onSubmit={handleSubmit}>
                <Form.Group>
                    <Form.Label>User Name</Form.Label>
                    <Form.Control
                        type="text"
                        value={user}
                        onChange={(e) => setUser(e.target.value)}
                        required
                    />
                </Form.Group>

                <br />

                <Form.Group>
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </Form.Group>

                <br />

                {warning && (
                    <Alert variant="danger">
                        {warning}
                    </Alert>
                )}

                <Button type="submit">Login</Button>
            </Form>
        </>
    );
}
