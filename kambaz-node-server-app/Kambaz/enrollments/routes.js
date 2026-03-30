import { enrollments } from "../database/index.js";
import * as dao from "./dao.js";

export default function EnrollmentRoutes(app) {
  const enrollUserInCourse = (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) { res.sendStatus(401); return; }
    const { cid } = req.params;
    const enrollment = dao.enrollUserInCourse(currentUser._id, cid);
    res.json(enrollment);
  };

  const unenrollUserFromCourse = (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) { res.sendStatus(401); return; }
    const { cid } = req.params;
    const index = enrollments.findIndex(
      (e) => e.user === currentUser._id && e.course === cid
    );
    if (index !== -1) enrollments.splice(index, 1);
    res.sendStatus(200);
  };

  app.post("/api/courses/:cid/enroll", enrollUserInCourse);
  app.delete("/api/courses/:cid/enroll", unenrollUserFromCourse);
}
