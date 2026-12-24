import Email from "../../../../models/Email.js";

const getAllEmailsService = async ({ status, search }) => {
  const query = {};
  if (status) query.status = status;
  if (search) {
    const regex = new RegExp(search, "i");
    query.$or = [
      { toEmail: regex },
      { fromEmail: regex },
      { subject: regex },
      { body: regex },
    ];
  }
  return await Email.find(query).sort({ createdAt: -1 });
};

export default getAllEmailsService;
