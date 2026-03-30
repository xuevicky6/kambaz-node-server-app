import { users } from "../database/index.js";

export const createUser = (user) => {
  const newUser = { ...user, _id: new Date().getTime().toString() };
  users.push(newUser);
  return newUser;
};

export const findAllUsers = () => users;

export const findUserById = (userId) =>
  users.find((u) => u._id === userId);

export const findUserByUsername = (username) =>
  users.find((u) => u.username === username);

export const findUserByCredentials = (username, password) =>
  users.find((u) => u.username === username && u.password === password);

export const updateUser = (userId, userUpdates) => {
  const index = users.findIndex((u) => u._id === userId);
  users[index] = { ...users[index], ...userUpdates };
  return users[index];
};

export const deleteUser = (userId) => {
  const index = users.findIndex((u) => u._id === userId);
  users.splice(index, 1);
};
