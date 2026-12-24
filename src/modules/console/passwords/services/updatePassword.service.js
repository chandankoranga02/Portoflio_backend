import Password from "../../../../models/Password.js";

const updatePasswordService = async (id, updates) => {
  const doc = await Password.findById(id).select("+value");
  if (!doc) return null;
  if (updates.key !== undefined) doc.key = updates.key;
  if (updates.value !== undefined) doc.value = updates.value;
  if (updates.tags !== undefined) doc.tags = updates.tags;
  await doc.save();
  return doc;
};

export default updatePasswordService;
