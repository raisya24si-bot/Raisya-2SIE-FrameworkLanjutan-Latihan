import ErrorPage from "../components/ErrorPage";

export default function Error403() {
  return (
    <ErrorPage
      code="403"
      description={`Forbidden.
You do not have permission to access this resource.`}
      image="/img/404.png"
    />
  );
}