import Password from "../../../../models/Password.js";

const createPasswordService = async ({ key, value, tags }) => {
  return await Password.create({ key, value, tags });
};

export default createPasswordService;
