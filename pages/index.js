/*********************************************************************************
* WEB422 – Assignment 3
*
* I declare that this assignment is my own work in accordance with Seneca's
* Academic Integrity Policy:
*
* https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
*
* Name: Gourav
* Student ID: 112278247
* Date: December 2, 2026
*
* Vercel App (Deployed) Link: https://web-422-a3-books-v2.vercel.app/login
*
********************************************************************************/


import { useForm } from "react-hook-form";
import { useRouter } from "next/router";
import { Form, Button, Row, Col } from "react-bootstrap";
import PageHeader from "../components/PageHeader";

export default function Home() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const router = useRouter();

  function submitForm(data) {
    router.push({
      pathname: "/books",
      query: Object.fromEntries(
        Object.entries(data).filter(([key, value]) => value !== "")
      ),
    });
  }

  return (
    <>
      <PageHeader
        text="Search Books"
        subtext="Find books by your favourite authors."
      />

      <Form onSubmit={handleSubmit(submitForm)}>
        <Form.Group className="mb-3">
          <Form.Label>Author</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter author name"
            className={errors.author ? "is-invalid" : ""}
            {...register("author", { required: true })}
          />
          {errors.author && (
            <div className="invalid-feedback">
              Please enter an author name.
            </div>
          )}
        </Form.Group>

        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter book title"
                {...register("title")}
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Subject</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter subject"
                {...register("subject")}
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Language</Form.Label>
              <Form.Control
                type="text"
                placeholder="Example: eng"
                {...register("language")}
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>First Publish Year</Form.Label>
              <Form.Control
                type="number"
                placeholder="Example: 1997"
                {...register("first_publish_year")}
              />
            </Form.Group>
          </Col>
        </Row>

        <Button type="submit" variant="primary">
          Search
        </Button>
      </Form>
    </>
  );
}
