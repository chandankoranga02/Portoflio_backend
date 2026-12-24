import Document from "../../../../models/Document.js";

const getAllDocumentsService = async ({ category, tag, search }) => {
  const query = {};
  if (category) query.category = category;
  if (tag) query.tags = tag;
  if (search) {
    const regex = new RegExp(search, "i");
    query.$or = [{ name: regex }, { description: regex }, { category: regex }];
  }
  return await Document.find(query).sort({ createdAt: -1 });
};

export default getAllDocumentsService;
