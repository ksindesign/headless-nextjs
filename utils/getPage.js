import { cleanAndTransformBlocks } from "./cleanAndTransformBlocks";

const getPage = async (uri) => {
  const params = {
    query: `
      query pageQuery($uri: String!) {
        nodeByUri(uri: $uri) {
          ... on Page {
            blocks(postTemplate: false)
          }
          ... on Property {
            blocks(postTemplate: false)
          }
        }
      }
    `,
    variables: {
      uri,
    },
  };

  const response = await fetch(process.env.WP_GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(params),
  });

  const { data } = await response.json();
  if (!data.nodeByUri) {
    return null;
  }
  const blocks = cleanAndTransformBlocks(data.nodeByUri.blocks);

  return blocks;
};

export default getPage;
