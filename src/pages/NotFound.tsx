import { Link } from 'react-router'

export function NotFound() {
  return (
    <section className="wrap py-32 text-center">
      <p className="text-[15px] text-muted">Error 404</p>
      <h1 className="display mt-3 text-5xl">This page doesn't exist</h1>
      <Link to="/" className="btn-primary mt-8">
        Back to the home page
      </Link>
    </section>
  )
}
