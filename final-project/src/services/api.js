import axios from "axios";

const BASE_URL = "https://final-project-api-alpha.vercel.app/api";

export const getJobs = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/jobs`);

    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const getJobById = async (id) => {
  try {
    const response = await axios.get(`${BASE_URL}/jobs/${id}`);

    return response.data;
  } catch (error) {
    console.log(error);
  }
};
