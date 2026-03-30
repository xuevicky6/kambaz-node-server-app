import { courses, enrollments } from "../database/index.js";

export const findAllCourses = () => courses;

export const findCoursesForEnrolledUser = (userId) => {
  const userEnrollments = enrollments.filter((e) => e.user === userId);
  const courseIds = userEnrollments.map((e) => e.course);
  return courses.filter((c) => courseIds.includes(c._id));
};

export const createCourse = (course) => {
  const newCourse = { ...course, _id: new Date().getTime().toString() };
  courses.push(newCourse);
  return newCourse;
};

export const deleteCourse = (id) => {
  const index = courses.findIndex((c) => c._id === id);
  courses.splice(index, 1);
};

export const updateCourse = (id, courseUpdates) => {
  const index = courses.findIndex((c) => c._id === id);
  courses[index] = { ...courses[index], ...courseUpdates };
  return courses[index];
};
