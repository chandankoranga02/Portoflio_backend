import Password from "../../../../models/Password.js";

const getPasswordByIdService = async (id, reveal = false) => {
  const finder = Password.findById(id);
  if (reveal) finder.select("+value");
  return await finder;
};

export default getPasswordByIdService;
