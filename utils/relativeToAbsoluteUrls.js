export const relativeToAbsoluteUrls = (htmlString = "") => {
  return htmlString.replace(process.env.NEXT_PUBLIC_WP_URL, "");
};
