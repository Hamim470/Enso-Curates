import { Suspense } from "react";
import { notFound } from "next/navigation";
import PublicPagePlaceholder from "@/components/common/PublicPagePlaceholder";
import { PUBLIC_PAGES } from "@/config/publicPages";

export function generateStaticParams() {
  return Object.keys(PUBLIC_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = PUBLIC_PAGES[slug];

  if (!page) {
    return {};
  }

  return {
    title: page.title,
    description: page.description,
  };
}

function PublicPageSkeleton() {
  return (
    <section aria-busy="true" aria-label="Loading page" className="mx-auto max-w-2xl py-12">
      <div className="mx-auto h-9 w-2/3 animate-pulse rounded-md bg-surface-muted motion-reduce:animate-none" />
      <div className="mx-auto mt-4 h-5 w-4/5 animate-pulse rounded-md bg-surface-muted motion-reduce:animate-none" />
    </section>
  );
}

async function PublicRouteContent({ params }) {
  const { slug } = await params;
  const page = PUBLIC_PAGES[slug];

  if (!page) {
    notFound();
  }

  return <PublicPagePlaceholder page={page} />;
}

export default function PublicRoutePage({ params }) {
  return (
    <Suspense fallback={<PublicPageSkeleton />}>
      <PublicRouteContent params={params} />
    </Suspense>
  );
}