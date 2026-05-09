import axios from "axios";
import { API_URL } from "../Constants/Constants";
import logger from "../Utils/Loggers";

export const getUsers = async () => {
  try {
    logger.info("Fetching users API...");

    const res = await axios.get(API_URL);

    logger.log("API Response:", res);
    logger.log("API Data:", res.data);

    return res.data;
  } catch (err) {
    logger.error("API Error:", err?.response || err.message);
    return [];
  }
};