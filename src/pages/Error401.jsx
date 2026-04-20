import ErrorPage from "../components/ErrorPage";

export default function Error401() {
  return (
    <ErrorPage
      code="401"
      description={`Unauthorized.
You are not authorized to access this page.
Please login and try again.`}
      image="/img/404.png"
    />
  );
}