import type { GetServerSideProps, InferGetServerSidePropsType } from "next";

export const getServerSideProps = (async ({ params }) => {
  const slug = params?.slug;
  return { props: { slug: Array.isArray(slug) ? slug : [] } };
}) satisfies GetServerSideProps<{ slug: string[] }>;

// Catch-all route. URL: /docs/a, /docs/a/b, /docs/a/b/c, ...
export default function DocsPage({
  slug,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <>
      <h1 className="text-3xl font-bold">Docs</h1>
      <p>URL parts: {slug.join(" / ")}</p>
    </>
  );
}
