import Note from "../../../../models/Note.js";

const createNoteService = async ({ title, body, tags, color }) => {
  return await Note.create({ title, body, tags, color });
};

export default createNoteService;
