import Link from "../../../../models/Link.js";

const getLinkByIdService = async (id) => {
  return await Link.findById(id);
};

export default getLinkByIdService;
