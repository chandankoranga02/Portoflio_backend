import Link from "../../../../models/Link.js";

const deleteLinkService = async (id) => {
  return await Link.findByIdAndDelete(id);
};

export default deleteLinkService;
