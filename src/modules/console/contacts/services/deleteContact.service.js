import Contact from "../../../../models/Contact.js";

const deleteContactService = async (id) => {
  return await Contact.findByIdAndDelete(id);
};

export default deleteContactService;
