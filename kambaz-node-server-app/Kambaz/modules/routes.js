import * as dao from "./dao.js";

export default function ModuleRoutes(app) {
  const findModulesForCourse = (req, res) => {
    const { cid } = req.params;
    const modules = dao.findModulesForCourse(cid);
    res.json(modules);
  };

  const createModule = (req, res) => {
    const { cid } = req.params;
    const module = dao.createModule({ ...req.body, course: cid });
    res.json(module);
  };

  const deleteModule = (req, res) => {
    const { mid } = req.params;
    dao.deleteModule(mid);
    res.sendStatus(200);
  };

  const updateModule = (req, res) => {
    const { mid } = req.params;
    dao.updateModule(mid, req.body);
    res.sendStatus(200);
  };

  app.get("/api/courses/:cid/modules", findModulesForCourse);
  app.post("/api/courses/:cid/modules", createModule);
  app.delete("/api/modules/:mid", deleteModule);
  app.put("/api/modules/:mid", updateModule);
}
