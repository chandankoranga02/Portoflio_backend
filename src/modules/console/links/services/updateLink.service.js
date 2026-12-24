import Link from "../../../../models/Link.js";

const updateLinkService = async (id, updates) => {
  const link = await Link.findById(id);
  if (!link) return null;
  if (updates.name !== undefined) link.name = updates.name;
  if (updates.url !== undefined) link.url = updates.url;
  if (updates.description !== undefined) link.description = updates.description;
  if (updates.category !== undefined) link.category = updates.category;
  await link.save();
  return link;
};

export default updateLinkService;
