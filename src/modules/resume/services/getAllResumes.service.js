import Resume from "../../../models/Resume.js";

const getAllResumesService = async () => {
  return await Resume.find().sort({ isActive: -1, createdAt: -1 });
};

export default getAllResumesService;
