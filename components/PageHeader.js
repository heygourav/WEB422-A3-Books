
import { Container } from "react-bootstrap";

export default function PageHeader({ text, subtext }) {
  return (
    <div className="bg-light py-5 mb-4">
      <Container>
        <h1 className="display-4">{text}</h1>

        {subtext && (
          <p className="lead">{subtext}</p>
        )}
      </Container>
    </div>
  );
}
