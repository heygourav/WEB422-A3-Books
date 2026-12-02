
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import useSWR from "swr";
import Link from "next/link";
import { Table, Button, Alert } from "react-bootstrap";
import PageHeader from "../components/PageHeader";

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function Books() {
  const router = useRouter();
  const [page, setPage] = useState(1);

  const query = router.query;

  const search = Object.entries(query)
    .map(([key, value]) => `${key}:${value}`)
    .join(" AND ");

  const url = router.isReady && search
    ? `https://openlibrary.org/search.json?q=${encodeURIComponent(search)}&page=${page}&limit=10`
    : null;

  const { data, error, isLoading } = useSWR(url, fetcher);

  useEffect(() => {
    setPage(1);
  }, [router.query]);

  return (
    <>
      <PageHeader
        text="Search Results"
        subtext={Object.entries(query)
          .map(([key, value]) => `${key}: ${value}`)
          .join(", ")}
      />

      {error && <Alert variant="danger">Unable to load books.</Alert>}

      {isLoading && <p>Loading books...</p>}

      {data && (
        <>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>First Published</th>
              </tr>
            </thead>

            <tbody>
              {data.docs.map((book) => (
                <tr key={book.key}>
                  <td>
                    <Link href={`/works/${book.key.split("/").pop()}`}>
                      {book.title}
                    </Link>
                  </td>
                  <td>{book.author_name?.join(", ") || "N/A"}</td>
                  <td>{book.first_publish_year || "N/A"}</td>
                </tr>
              ))}
            </tbody>
          </Table>

          <div className="d-flex justify-content-between">
            <Button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </Button>

            <span>Page {page}</span>

            <Button
              disabled={page * 10 >= data.numFound}
              onClick={() => setPage(page + 1)}
            >
              Next
            </Button>
          </div>
        </>
      )}
    </>
  );
}
