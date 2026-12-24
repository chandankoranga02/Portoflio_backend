import Experience from "../../../models/Experience.js";
import { uploadToCloudinary } from "../../../config/cloudinary.js";

const createExperienceService = async ({
  role,
  company,
  duration,
  desc,
  tech,
  image,
  imageFile,
  live,
  order,
  isVisible,
}) => {
  let imageUrl = image;

  if (imageFile) {
    const uploaded = await uploadToCloudinary(imageFile, "portfolio/experiences");
    imageUrl = uploaded.url;
  }

  const experience = await Experience.create({
    role,
    company,
    duration,
    desc,
    tech,
    image: imageUrl,
    live,
    order,
    isVisible,
  });

  return experience;
};

export default createExperienceService;
