import { gql } from "@apollo/client";
import client from "client";

const handler = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }
  try {
    const filters =
      typeof req.body === "string" ? JSON.parse(req.body) : req.body;

    let hasParkingFilter = ``;
    let petFriendlyFilter = ``;
    let minPriceFilter = ``;
    let maxPriceFilter = ``;

    if (filters.hasParking) {
      hasParkingFilter = `{compare: EQUAL_TO, key: "has_parking", value: "1"},\n`;
    }
    if (filters.petFriendly) {
      petFriendlyFilter = `{compare: EQUAL_TO, key: "pet_friendly", value: "1"},\n`;
    }

    if (filters.minPrice) {
      minPriceFilter = `{compare: GREATER_THAN_OR_EQUAL_TO, key: "price", value: "${filters.minPrice}", type: NUMERIC},\n`;
    }
    if (filters.maxPrice) {
      maxPriceFilter = `{compare: LESS_THAN_OR_EQUAL_TO, key: "price", value: "${filters.maxPrice}", type: NUMERIC},\n`;
    }

    const { data } = await client.query({
      query: gql`
        query AllPropertiesQuery {
          properties(where: { offsetPagination: {size: 3 , offset: ${
            ((filters.page || 1) - 1) * 3
          }}
          metaQuery: {
            relation: AND
            metaArray: [
              ${petFriendlyFilter}
              ${hasParkingFilter}
              ${minPriceFilter}
              ${maxPriceFilter}
        ]}
        }) {
            pageInfo {
              offsetPagination {
                total
              }
            }
            nodes {
              title
              uri
              featuredImage {
                node {
                  altText
                  title
                  sourceUrl
                }
              }
              propertyFeatures {
                bathrooms
                bedrooms
                hasParking
                petFriendly
                price
              }
              databaseId
            }
          }
        }
      `,
    });
    console.log("SERVER SIDE: ", data.properties.nodes);
    return res.status(200).json({
      total: data.properties.pageInfo.offsetPagination.total,
      properties: data.properties.nodes,
    });
  } catch (e) {
    console.log("ERROR: ", e);
    return res
      .status(500)
      .json({ error: "Search failed", details: e?.message });
  }
};

export default handler;
