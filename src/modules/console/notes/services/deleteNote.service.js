import Note from "../../../../models/Note.js";

const deleteNoteService = async (id) => {
  return await Note.findByIdAndDelete(id);
};

export default deleteNoteService;
