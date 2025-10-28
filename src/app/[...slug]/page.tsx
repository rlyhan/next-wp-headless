import { GutenbergRenderer } from "@/components/GutenbergRenderer";
import client from "@/lib/apolloClient";
import PageBySlugQueryGql from "@/graphql/queries/pageBySlug.graphql";
import {
  PageBySlugQuery,
  PageBySlugQueryVariables,
} from "@/graphql/generated/graphql";

export default async function Page({ params }: { params: { slug: string } }) {
  const { data } = await client.query<
    PageBySlugQuery,
    PageBySlugQueryVariables
  >({
    query: PageBySlugQueryGql,
    variables: { slug: params.slug },
  });

  if (!data?.page) {
    return <p>Page not found</p>;
  }

  return (
    <main className="max-w-5xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">{data.page.title}</h1>
      <GutenbergRenderer content={data.page.content} />
    </main>
  );
}
