// This is for the child pages

import { BlockRenderer } from "components/BlockRenderer";
import getPage from "utils/getPage";
import { notFound } from "next/navigation";
import getSeo from "utils/getSeo";

const Page = async ({ params }) => {
  const data = await getPage(params.slug.join("/"));
  if (!data) {
    notFound();
  }
  return <BlockRenderer blocks={data} />;
};

export async function generateMetadata({ params }) {
  const path = params.slug ? params.slug.join("/") : "";
  const seo = await getSeo(path);
  return {
    title: seo?.title || "",
    description: seo?.metaDesc || "",
  };
}

export default Page;
