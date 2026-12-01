const authenticate = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/authorization");
const { createBatchController } = require("./batch.controller");
const express = require("express");


const batchRouter = express.Router();

batchRouter.post(
  "/batches",
  authenticate,
  authorize("admin"),
  createBatchController,
);

module.exports = batchRouter