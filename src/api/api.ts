import axios from "axios";
import { Course } from "../types/course";


const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/course`;

export const fetchCourses = async (): Promise<Course[]> => {
  const res = await axios.get<Course[]>(BASE_URL);
  return res.data;
};

export const fetchCourseById = async (
  id: string | number
): Promise<Course> => {
  const res = await axios.get<Course>(`${BASE_URL}/${id}`);
  return res.data;
};

export const createCourse = async (
  data: Course
): Promise<Course> => {
  const res = await axios.post<Course>(BASE_URL, data);
  return res.data;
};

export const updateCourse = async (
  id: string | number,
  data: Course
): Promise<Course> => {
  const res = await axios.put<Course>(`${BASE_URL}/${id}`, data);
  return res.data;
};

export const deleteCourse = async (
  id: string | number
): Promise<void> => {
  await axios.delete(`${BASE_URL}/${id}`);
};
