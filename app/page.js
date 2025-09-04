// This is the index page

import { BlockRenderer } from "components/BlockRenderer";
import getPage from "utils/getPage";
import { notFound } from "next/navigation";
import getSeo from "utils/getSeo";

const Home = async () => {
  const data = await getPage("/");
  if (!data) {
    notFound();
  }
  return <BlockRenderer blocks={data} />;
};

export async function generateMetadata() {
  const seo = await getSeo("/");
  return {
    title: seo?.title || "",
    description: seo?.metaDesc || "",
  };
}

export default Home;
