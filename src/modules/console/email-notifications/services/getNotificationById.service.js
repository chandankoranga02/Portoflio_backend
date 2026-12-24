import EmailNotification from "../../../../models/EmailNotification.js";

const getNotificationByIdService = async (id) => {
  return await EmailNotification.findById(id);
};

export default getNotificationByIdService;
