import { gql } from "@apollo/client";
import client from "client";
import { cleanAndTransformBlocks } from "utils/cleanAndTransformBlocks";

export const getPageStaticProps = async (context) => {
  const uri = context.params?.slug ? `/${context.params.slug.join("/")}/` : "/";

  const { data } = await client.query({
    query: gql`
      query pageQuery($uri: String!) {
        nodeByUri(uri: $uri) {
          ... on Page {
            id
            title
            seo {
              title
              metaDesc
            }
            blocks(postTemplate: false)
          }
          ... on Property {
            id
            title
            seo {
              title
              metaDesc
            }
            blocks(postTemplate: false)
          }
        }
      }
    `,
    variables: {
      uri,
    },
  });

  // Check if nodeByUri exists and has the expected data
  if (!data.nodeByUri) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      seo: data.nodeByUri.seo,
      title: data.nodeByUri.title || "",
      blocks: cleanAndTransformBlocks(data.nodeByUri.blocks),
    },
  };
};
