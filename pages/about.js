
import PageHeader from "../components/PageHeader";
import BookDetails from "../components/BookDetails";

export default function About() {
  const book = {
    title: "The Hobbit",
    first_publish_date: "1937",
    description: "A fantasy novel written by J.R.R. Tolkien.",
    covers: [8739161]
  };

  return (
    <>
      <PageHeader
        text="About"
        subtext="Welcome to my book search application."
      />

      <p>
        This website allows users to search for books,
        view book details, and save their favourite books.
        Book information is provided by Open Library.
      </p>

      <BookDetails
        book={book}
        workId="OL262758W"
        showFavouriteBtn={false}
      />
    </>
  );
}
