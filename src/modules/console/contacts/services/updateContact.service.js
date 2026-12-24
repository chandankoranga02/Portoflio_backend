import Contact from "../../../../models/Contact.js";

const updateContactService = async (id, updates) => {
  const contact = await Contact.findById(id);
  if (!contact) return null;
  if (updates.name !== undefined) contact.name = updates.name;
  if (updates.phoneNumber !== undefined) contact.phoneNumber = updates.phoneNumber;
  if (updates.email !== undefined) contact.email = updates.email;
  await contact.save();
  return contact;
};

export default updateContactService;
