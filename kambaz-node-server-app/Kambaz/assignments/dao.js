import { assignments } from "../database/index.js";

export const findAssignmentsForCourse = (courseId) =>
  assignments.filter((a) => a.course === courseId);

export const createAssignment = (assignment) => {
  const newAssignment = { ...assignment, _id: new Date().getTime().toString() };
  assignments.push(newAssignment);
  return newAssignment;
};

export const deleteAssignment = (id) => {
  const index = assignments.findIndex((a) => a._id === id);
  assignments.splice(index, 1);
};

export const updateAssignment = (id, assignmentUpdates) => {
  const index = assignments.findIndex((a) => a._id === id);
  assignments[index] = { ...assignments[index], ...assignmentUpdates };
  return assignments[index];
};
