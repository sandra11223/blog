import axios from "axios";

const API_URL = "http://localhost:4000";

export const blogss = async (formData, userid) => {
  try {
    const res = await axios.post(
      `${API_URL}/post/addPost/${userid}`,
      formData
    );
    return res.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error || error.message
    );
  }
};