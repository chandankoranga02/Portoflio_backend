import Note from "../../../../models/Note.js";

const getNoteByIdService = async (id) => {
  return await Note.findById(id);
};

export default getNoteByIdService;
