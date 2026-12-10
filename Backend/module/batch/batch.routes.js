const authenticate = require("../../middlewares/auth.middleware");
const authorize = require("../../middlewares/authorization");
const {
  createBatchController,
  getAllBatchesController,
  getSingelBatchController,
  getBatchesByNameController,
  updateBatchController
} = require("./batch.controller");
const express = require("express");

const batchRouter = express.Router();

batchRouter.post(
  "/batches",
  authenticate,
  authorize("admin"),
  createBatchController,
);

batchRouter.get(
  "/batches",
  authenticate,
  authorize("admin"),
  getAllBatchesController,
);

batchRouter.get(
  "/batches/:id",
  authenticate,
  authorize("admin"),
  getSingelBatchController,
);

// GET /batches/name/:name
batchRouter.get(
  "/batches/name/:name",
  authenticate,
  authorize("admin"),
  getBatchesByNameController,
);

batchRouter.patch(
  "/batches/:id/update",
  authenticate,
  authorize("admin"),
  updateBatchController,
);

module.exports = batchRouter;
