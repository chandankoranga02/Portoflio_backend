import Note from "../../../../models/Note.js";

const updateNoteService = async (id, updates) => {
  const note = await Note.findById(id);
  if (!note) return null;
  if (updates.title !== undefined) note.title = updates.title;
  if (updates.body !== undefined) note.body = updates.body;
  if (updates.tags !== undefined) note.tags = updates.tags;
  if (updates.color !== undefined) note.color = updates.color;
  await note.save();
  return note;
};

export default updateNoteService;
