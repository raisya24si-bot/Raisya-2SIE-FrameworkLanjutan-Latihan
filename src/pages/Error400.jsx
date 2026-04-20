import ErrorPage from "../components/ErrorPage";

export default function Error400() {
  return (
    <ErrorPage
      code="400"
      description={`Bad Request.
The request could not be understood by the server
due to invalid syntax.`}
      image="/img/404.png"
    />
  );
}