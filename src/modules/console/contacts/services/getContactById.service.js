import Contact from "../../../../models/Contact.js";

const getContactByIdService = async (id) => {
  return await Contact.findById(id);
};

export default getContactByIdService;
