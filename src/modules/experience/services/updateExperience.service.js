import Experience from "../../../models/Experience.js";
import { uploadToCloudinary } from "../../../config/cloudinary.js";

const updateExperienceService = async (
  id,
  { role, company, duration, desc, tech, image, imageFile, live, order, isVisible }
) => {
  const experience = await Experience.findById(id);

  if (!experience) {
    return null;
  }

  if (imageFile) {
    const uploaded = await uploadToCloudinary(imageFile, "portfolio/experiences");
    experience.image = uploaded.url;
  } else if (image !== undefined) {
    experience.image = image;
  }

  if (role !== undefined) experience.role = role;
  if (company !== undefined) experience.company = company;
  if (duration !== undefined) experience.duration = duration;
  if (desc !== undefined) experience.desc = desc;
  if (tech !== undefined) experience.tech = tech;
  if (live !== undefined) experience.live = live;
  if (order !== undefined) experience.order = order;
  if (isVisible !== undefined) experience.isVisible = isVisible;

  await experience.save();
  return experience;
};

export default updateExperienceService;
