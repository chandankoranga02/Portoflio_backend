import Contact from "../../../../models/Contact.js";

const getAllContactsService = async (search) => {
  const query = {};
  if (search) {
    const regex = new RegExp(search, "i");
    query.$or = [{ name: regex }, { phoneNumber: regex }, { email: regex }];
  }
  return await Contact.find(query).sort({ name: 1 });
};

export default getAllContactsService;
