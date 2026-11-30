const express = require("express");
const {
  registerStudentController,
  getAllStudentsController,
  getSingleStudentController,
  updateStudentController,
  activateStudentController,
  inActiveStudentController,
} = require("./student.controller");
const authenticate = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/authorization");

const studentRouter = express.Router();

studentRouter.post(
  "/students",
  authenticate,
  authorize("admin"),
  registerStudentController,
);

studentRouter.get(
  "/students",
  authenticate,
  authorize("admin"),
  getAllStudentsController,
);

studentRouter.get(
  "/students/:id",
  authenticate,
  authorize("admin"),
  getSingleStudentController,
);

studentRouter.patch(
  "/students/:id/update",
  authenticate,
  authorize("admin"),
  updateStudentController,
);

studentRouter.patch(
  "/students/:id/active",
  authenticate,
  authorize("admin"),
  activateStudentController,
);

studentRouter.patch(
  "/students/:id/inactive",
  authenticate,
  authorize("admin"),
  inActiveStudentController,
);

module.exports = studentRouter;
