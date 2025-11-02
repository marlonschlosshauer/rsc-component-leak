export const getBlocks = (slug: string) => {
  switch (slug) {
    case "products":
      return ["foo", "bar"];
    case "services":
      return ["bar"];
    default:
      return ["foo"];
  }
};
