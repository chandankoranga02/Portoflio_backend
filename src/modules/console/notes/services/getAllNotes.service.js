import Note from "../../../../models/Note.js";

const getAllNotesService = async ({ tag, search }) => {
  const query = {};
  if (tag) query.tags = tag;
  if (search) {
    const regex = new RegExp(search, "i");
    query.$or = [{ title: regex }, { body: regex }];
  }
  return await Note.find(query).sort({ updatedAt: -1 });
};

export default getAllNotesService;
