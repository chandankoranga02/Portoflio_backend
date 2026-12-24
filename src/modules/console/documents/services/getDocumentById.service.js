import Document from "../../../../models/Document.js";

const getDocumentByIdService = async (id) => {
  return await Document.findById(id);
};

export default getDocumentByIdService;
