import Link from "../../../../models/Link.js";

const createLinkService = async ({ name, url, description, category }) => {
  return await Link.create({ name, url, description, category });
};

export default createLinkService;
