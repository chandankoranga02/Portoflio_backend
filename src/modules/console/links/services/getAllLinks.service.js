import Link from "../../../../models/Link.js";

const getAllLinksService = async ({ category, search }) => {
  const query = {};
  if (category) query.category = category;
  if (search) {
    const regex = new RegExp(search, "i");
    query.$or = [{ name: regex }, { url: regex }, { description: regex }];
  }
  return await Link.find(query).sort({ createdAt: -1 });
};

export default getAllLinksService;
