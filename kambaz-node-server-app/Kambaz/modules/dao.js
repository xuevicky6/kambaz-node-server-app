import { modules } from "../database/index.js";

export const findModulesForCourse = (courseId) =>
  modules.filter((m) => m.course === courseId);

export const createModule = (module) => {
  const newModule = { ...module, _id: new Date().getTime().toString() };
  modules.push(newModule);
  return newModule;
};

export const deleteModule = (id) => {
  const index = modules.findIndex((m) => m._id === id);
  modules.splice(index, 1);
};

export const updateModule = (id, moduleUpdates) => {
  const index = modules.findIndex((m) => m._id === id);
  modules[index] = { ...modules[index], ...moduleUpdates };
  return modules[index];
};
