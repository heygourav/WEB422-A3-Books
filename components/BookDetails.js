
import { useState, useEffect } from "react";
import { useAtom } from "jotai";
import { favouritesAtom } from "../store";
import { Button, Row, Col } from "react-bootstrap";
import {
    addToFavourites,
    removeFromFavourites
} from "../lib/userData";

export default function BookDetails({
    book,
    workId,
    showFavouriteBtn = true
}) {
    const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);

    const [showAdded, setShowAdded] = useState(false);

    useEffect(() => {
        setShowAdded(favouritesList?.includes(workId) || false);
    }, [favouritesList, workId]);

    async function favouritesClicked() {
        if (showAdded) {
            setFavouritesList(
                await removeFromFavourites(workId)
            );
        } else {
            setFavouritesList(
                await addToFavourites(workId)
            );
        }
    }

    if (!book) {
        return <p>Book information is not available.</p>;
    }

    const coverId = book.covers?.[0];

    return (
        <Row className="mt-4">
            <Col md={4}>
                <img
                    src={
                        coverId
                            ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`
                            : "/no-cover.png"
                    }
                    alt={book.title || "Book cover"}
                    className="img-fluid"
                    onError={(e) => {
                        e.currentTarget.src = "/no-cover.png";
                    }}
                />
            </Col>

            <Col md={8}>
                <h2>{book.title}</h2>

                <p>
                    <strong>First Published:</strong>{" "}
                    {book.first_publish_date || "N/A"}
                </p>

                <p>
                    {typeof book.description === "string"
                        ? book.description
                        : book.description?.value || "No description available."}
                </p>

                {showFavouriteBtn && (
                    <Button
                        variant={showAdded ? "primary" : "outline-primary"}
                        onClick={favouritesClicked}
                    >
                        {showAdded ? "+ Favourite (added)" : "+ Favourite"}
                    </Button>
                )}
            </Col>
        </Row>
    );
}
