import ErrorPage from "../components/ErrorPage";

export default function NotFound() {
  return (
    <ErrorPage
      code="404"
      description={`Page not found.
The page you are looking for might have been removed,
had its name changed, or is temporarily unavailable.`}
      image="/img/404.png"
    />
  );
}