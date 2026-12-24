import Project from "../../../models/Project.js";
import { uploadToCloudinary } from "../../../config/cloudinary.js";

const updateProjectService = async (
  id,
  { name, desc, tech, image, imageFile, github, live, order, isVisible }
) => {
  const project = await Project.findById(id);

  if (!project) {
    return null;
  }

  if (imageFile) {
    const uploaded = await uploadToCloudinary(imageFile, "portfolio/projects");
    project.image = uploaded.url;
  } else if (image !== undefined) {
    project.image = image;
  }

  if (name !== undefined) project.name = name;
  if (desc !== undefined) project.desc = desc;
  if (tech !== undefined) project.tech = tech;
  if (github !== undefined) project.github = github;
  if (live !== undefined) project.live = live;
  if (order !== undefined) project.order = order;
  if (isVisible !== undefined) project.isVisible = isVisible;

  await project.save();
  return project;
};

export default updateProjectService;
