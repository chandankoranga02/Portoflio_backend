import ApiKey from "../../../../models/ApiKey.js";

const updateApiKeyService = async (id, updates) => {
  const doc = await ApiKey.findById(id).select("+value");
  if (!doc) return null;
  if (updates.name !== undefined) doc.name = updates.name;
  if (updates.key !== undefined) doc.key = updates.key;
  if (updates.value !== undefined) doc.value = updates.value;
  if (updates.group !== undefined) doc.group = updates.group;
  if (updates.tags !== undefined) doc.tags = updates.tags;
  if (updates.description !== undefined) doc.description = updates.description;
  await doc.save();
  return doc;
};

export default updateApiKeyService;
