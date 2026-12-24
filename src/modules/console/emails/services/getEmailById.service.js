import Email from "../../../../models/Email.js";

const getEmailByIdService = async (id) => {
  return await Email.findById(id);
};

export default getEmailByIdService;
