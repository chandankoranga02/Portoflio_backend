import Project from "../../../models/Project.js";
import { uploadToCloudinary } from "../../../config/cloudinary.js";

const createProjectService = async ({
  name,
  desc,
  tech,
  image,
  imageFile,
  github,
  live,
  order,
  isVisible,
}) => {
  let imageUrl = image;

  if (imageFile) {
    const uploaded = await uploadToCloudinary(imageFile, "portfolio/projects");
    imageUrl = uploaded.url;
  }

  const project = await Project.create({
    name,
    desc,
    tech,
    image: imageUrl,
    github,
    live,
    order,
    isVisible,
  });

  return project;
};

export default createProjectService;
