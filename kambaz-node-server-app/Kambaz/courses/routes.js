import * as dao from "./dao.js";
import * as enrollmentsDao from "../enrollments/dao.js";

export default function CourseRoutes(app) {
  const findAllCourses = (req, res) => {
    const { uid } = req.query;
    if (uid === "current") {
      const currentUser = req.session["currentUser"];
      if (!currentUser) {
        res.sendStatus(401);
        return;
      }
      const courses = dao.findCoursesForEnrolledUser(currentUser._id);
      res.json(courses);
    } else {
      const courses = dao.findAllCourses();
      res.json(courses);
    }
  };

  const findCoursesForUser = (req, res) => {
    const { userId } = req.params;
    let id = userId;
    if (userId === "current") {
      const currentUser = req.session["currentUser"];
      if (!currentUser) {
        res.sendStatus(401);
        return;
      }
      id = currentUser._id;
    }
    const courses = dao.findCoursesForEnrolledUser(id);
    res.json(courses);
  };

  const createCourseForUser = (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const course = dao.createCourse(req.body);
    enrollmentsDao.enrollUserInCourse(currentUser._id, course._id);
    res.json(course);
  };

  const createCourse = (req, res) => {
    const course = dao.createCourse(req.body);
    res.json(course);
  };

  const deleteCourse = (req, res) => {
    const { courseId } = req.params;
    dao.deleteCourse(courseId);
    res.sendStatus(200);
  };

  const updateCourse = (req, res) => {
    const { courseId } = req.params;
    dao.updateCourse(courseId, req.body);
    res.sendStatus(200);
  };

  app.get("/api/courses", findAllCourses);
  app.get("/api/users/:userId/courses", findCoursesForUser);
  app.post("/api/users/current/courses", createCourseForUser);
  app.post("/api/courses", createCourse);
  app.delete("/api/courses/:courseId", deleteCourse);
  app.put("/api/courses/:courseId", updateCourse);
}
