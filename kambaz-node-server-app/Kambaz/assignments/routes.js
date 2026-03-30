import * as dao from "./dao.js";

export default function AssignmentRoutes(app) {
  const findAssignmentsForCourse = (req, res) => {
    const { cid } = req.params;
    const assignments = dao.findAssignmentsForCourse(cid);
    res.json(assignments);
  };

  const createAssignment = (req, res) => {
    const { cid } = req.params;
    const assignment = dao.createAssignment({ ...req.body, course: cid });
    res.json(assignment);
  };

  const deleteAssignment = (req, res) => {
    const { aid } = req.params;
    dao.deleteAssignment(aid);
    res.sendStatus(200);
  };

  const updateAssignment = (req, res) => {
    const { aid } = req.params;
    dao.updateAssignment(aid, req.body);
    res.sendStatus(200);
  };

  app.get("/api/courses/:cid/assignments", findAssignmentsForCourse);
  app.post("/api/courses/:cid/assignments", createAssignment);
  app.delete("/api/assignments/:aid", deleteAssignment);
  app.put("/api/assignments/:aid", updateAssignment);
}
