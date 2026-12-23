import { Seo } from "@/components/common/Seo";
import { Button } from "@/components/common/Button";

export default function NotFound() {
  return (
    <section className="container-page py-28 sm:py-40">
      <Seo title="Page not found" description="The page you are looking for does not exist." />
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-5 text-6xl sm:text-8xl">Page not found.</h1>
      <p className="mt-6 max-w-md text-ink/70">The page you were looking for has moved or does not exist.</p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Button to="/">Back to Products</Button>
        <Button to="/products" variant="outline">Browse Products</Button>
      </div>
    </section>
  );
}
