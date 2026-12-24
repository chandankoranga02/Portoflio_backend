import Resume from "../../../models/Resume.js";

const getActiveResumeService = async () => {
  return await Resume.findOne({ isActive: true }).sort({ updatedAt: -1 });
};

export default getActiveResumeService;
