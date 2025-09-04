import { NextResponse } from "next/server";

export async function POST(request) {
  // if (req.method !== "POST") {
  //   return res.status(405).json({ error: "Method Not Allowed" });
  // }
  try {
    const filters = await request.json();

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

    const response = await fetch(process.env.WP_GRAPHQL_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `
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
      }),
    });

    const { data } = await response.json();
    return NextResponse.json({
      total: data.properties.pageInfo.offsetPagination.total,
      properties: data.properties.nodes,
    });
  } catch (e) {
    console.log("ERROR: ", e);
  }
}
