import { enrollments } from "../database/index.js";

export const enrollUserInCourse = (userId, courseId) => {
  const newEnrollment = {
    _id: new Date().getTime().toString(),
    user: userId,
    course: courseId,
  };
  enrollments.push(newEnrollment);
  return newEnrollment;
};
