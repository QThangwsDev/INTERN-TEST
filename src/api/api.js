import axios from "axios";

const BASE_URL = "https://6938e7e24618a71d77d19513.mockapi.io/api/v1/course";

export const fetchCourses = async ({
  page = 1,
  limit = 10,
  search = "",
  category = "",
  level = "",
}) => {
  const params = {
    page,
    limit,
  };

  if (search) params.search = search;
  if (category && category !== "all") params.category = category;
  if (level && level !== "all") params.level = level;

  const response = await axios.get(BASE_URL, { params });
  return response.data; 
};

export const fetchCourseById = async (id) => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data;
};

export const createCourse = async (data) => {
  const response = await axios.post(BASE_URL, data);
  return response.data;
};

export const updateCourse = async (id, data) => {
  const response = await axios.put(`${BASE_URL}/${id}`, data);
  return response.data;
};

export const deleteCourseApi = async (id) => {
  const response = await axios.delete(`${BASE_URL}/${id}`);
  return response.data;
};