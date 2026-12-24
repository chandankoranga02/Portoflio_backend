import Password from "../../../../models/Password.js";

const deletePasswordService = async (id) => {
  return await Password.findByIdAndDelete(id);
};

export default deletePasswordService;
