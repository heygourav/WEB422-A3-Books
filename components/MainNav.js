
import Link from "next/link";
import { useRouter } from "next/router";
import { useAtom } from "jotai";
import {
    Navbar,
    Nav,
    Container,
    NavDropdown
} from "react-bootstrap";

import { readToken, removeToken } from "../lib/authenticate";
import { favouritesAtom } from "../store";

export default function MainNav() {
    const router = useRouter();
    const token = readToken();
    const [, setFavouritesList] = useAtom(favouritesAtom);

    function logout() {
        removeToken();
        setFavouritesList(undefined);
        router.push("/login");
    }

    return (
        <Navbar bg="primary" variant="dark" expand="lg">
            <Container>
                <Navbar.Brand as={Link} href="/">
                    Open Library
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="main-nav" />

                <Navbar.Collapse id="main-nav">
                    <Nav className="ms-auto">
                        <Nav.Link as={Link} href="/">
                            Search
                        </Nav.Link>

                        <Nav.Link as={Link} href="/about">
                            About
                        </Nav.Link>
                    </Nav>

                    {token && (
                        <Nav>
                            <NavDropdown
                                title={token.userName}
                                id="user-dropdown"
                            >
                                <NavDropdown.Item
                                    as={Link}
                                    href="/favourites"
                                >
                                    Favourites
                                </NavDropdown.Item>

                                <NavDropdown.Item onClick={logout}>
                                    Logout
                                </NavDropdown.Item>
                            </NavDropdown>
                        </Nav>
                    )}

                    {!token && (
                        <Nav>
                            <Nav.Link as={Link} href="/register">
                                Register
                            </Nav.Link>
                        </Nav>
                    )}
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
