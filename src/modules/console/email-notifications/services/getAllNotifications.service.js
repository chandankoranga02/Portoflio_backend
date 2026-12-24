import EmailNotification from "../../../../models/EmailNotification.js";

const getAllNotificationsService = async ({ status }) => {
  const query = {};
  if (status) query.status = status;
  return await EmailNotification.find(query).sort({ scheduledTime: 1 });
};

export default getAllNotificationsService;
