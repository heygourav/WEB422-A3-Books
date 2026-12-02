
import useSWR from "swr";
import Link from "next/link";
import Error from "next/error";
import { Card, Button } from "react-bootstrap";

const fetcher = (url) => fetch(url).then(res => res.json());

export default function BookCard({ workId }) {
  const { data, error } = useSWR(
    `https://openlibrary.org/works/${workId}.json`,
    fetcher
  );

  if (error) {
    return <Error statusCode={404} />;
  }

  if (!data) {
    return <p>Loading...</p>;
  }

  const coverId = data.covers?.[0];

  return (
    <Card className="h-100">
      <Card.Img
        variant="top"
        src={
          coverId
            ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
            : "/no-cover.png"
        }
        alt={data.title || "Book cover"}
        onError={(e) => {
          e.currentTarget.src = "/no-cover.png";
        }}
        style={{ height: "250px", objectFit: "contain" }}
      />

      <Card.Body>
        <Card.Title>{data.title || ""}</Card.Title>

        <Card.Text>
          First Published: {data.first_publish_date || "N/A"}
        </Card.Text>

        <Button as={Link} href={`/works/${workId}`}>
          View Details
        </Button>
      </Card.Body>
    </Card>
  );
}
