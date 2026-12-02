
import { useRouter } from "next/router";
import useSWR from "swr";
import PageHeader from "../../components/PageHeader";
import BookDetails from "../../components/BookDetails";

const fetcher = (url) => fetch(url).then(res => res.json());

export default function Work() {
  const router = useRouter();
  const { workId } = router.query;

  const { data, error } = useSWR(
    workId ? `https://openlibrary.org/works/${workId}.json` : null,
    fetcher
  );

  if (error) return <p>Unable to load this book.</p>;
  if (!data) return <p>Loading...</p>;

  return (
    <>
      <PageHeader
        text={data.title}
        subtext="Book Information"
      />

      <BookDetails book={data} workId={workId} />
    </>
  );
}
