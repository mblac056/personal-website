import { Link } from "react-router";

function NoMatch() {
  return (
    <section>
      <div className="flex flex-col items-center justify-center gap-y-5">
        <h1 className="text-9xl font-bold text-[--primary-color]">404</h1>
        <p className="text-3xl font-medium text-gray-700 dark:text-white">Page not found</p>
        <Link
          className="rounded-md bg-[--primary-color] px-16 py-2 text-white transition-opacity hover:opacity-90"
          to="/"
        >
          Go back
        </Link>
      </div>
    </section>
  );
}

export default NoMatch;
