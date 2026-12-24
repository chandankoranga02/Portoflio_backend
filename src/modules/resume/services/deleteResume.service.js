import Resume from "../../../models/Resume.js";

const deleteResumeService = async (id) => {
  return await Resume.findByIdAndDelete(id);
};

export default deleteResumeService;
