import Contact from "../../../../models/Contact.js";

const createContactService = async ({ name, phoneNumber, email }) => {
  return await Contact.create({ name, phoneNumber, email });
};

export default createContactService;
