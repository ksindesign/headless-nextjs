"use client";

import { useRouter, usePathname } from "next/navigation";
import { Results } from "components/Results";
import { useEffect, useState } from "react";
import { Pagination } from "./Pagination";
import queryString from "query-string";
import { Filters } from "./Filters";

export const PropertySearch = () => {
  const [properties, setProperties] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const pageSize = 3;
  const router = useRouter();
  const pathname = usePathname();
  const windowLocationSearch = window.location.search;

  const search = async () => {
    let { page, minPrice, maxPrice, petFriendly, hasParking } =
      queryString.parse(windowLocationSearch); // return ?page={}...

    const filters = {};
    if (minPrice) {
      filters.minPrice = parseInt(minPrice);
    } else {
      minPrice = null;
    }

    if (maxPrice) {
      filters.maxPrice = parseInt(maxPrice);
    } else {
      maxPrice = null;
    }

    if (hasParking === "true") {
      filters.hasParking = true;
    }
    if (petFriendly === "true") {
      filters.petFriendly = true;
    }

    const response = await fetch(`/api/search`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        page: parseInt(page || "1"),
        ...filters,
      }),
    });
    const data = await response.json();
    console.log("SEARCH DATA: ", data);
    setProperties(data.properties);
    setTotalResults(data.total);
  };

  const handleRageClick = async (pageNamer) => {
    let { petFriendly, hasParking, minPrice, maxPrice } = queryString.parse(
      window.location.search
    );

    router.push(
      `${pathname}?page=${pageNamer}&petFriendly=${
        petFriendly === "true"
      }&hasParking=${
        hasParking === "true"
      }&minPrice=${minPrice}&maxPrice=${maxPrice}`
    );
  };

  const handleSearch = async ({
    petFriendly,
    hasParking,
    minPrice,
    maxPrice,
  }) => {
    // update our browser url
    //search
    router.push(
      `${pathname}?page=1&petFriendly=${!!petFriendly}&hasParking=${!!hasParking}&minPrice=${minPrice}&maxPrice=${maxPrice}`
    );
  };

  useEffect(() => {
    search();
  }, [search]);

  return (
    <div className="flex flex-col justify-center h-[100vh]">
      <Filters onSearch={handleSearch} />
      <Results properties={properties} />
      <Pagination
        totalPages={Math.ceil(totalResults / pageSize)}
        onPageClick={handleRageClick}
      />
    </div>
  );
};
