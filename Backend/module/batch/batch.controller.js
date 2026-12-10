const asyncWraper = require("../../utils/error-handler");
const {
  createBatch,
  getAllBatches,
  getSingleBatch,
  getBatchesByName,
  updateBatch,
} = require("./batch.service");

const createBatchController = async (req, res) => {
  const batch = await createBatch(req.body);
  return res.status(201).json({ success: true, data: batch });
};

const getAllBatchesController = async (req, res) => {
  const batches = await getAllBatches();
  return res.status(200).json({ success: true, data: batches });
};

const getSingleBatchController = async (req, res) => {
  const { id } = req.params;
  const batch = await getSingleBatch(id);
  return res.status(200).json({ success: true, data: batch });
};

const getBatchesByNameController = async (req, res) => {
  const batches = await getBatchesByName(req.params.name);

  return res.status(200).json({
    success: true,
    data: batches,
  });
};

const updateBatchController = async (req, res) => {
  const { id } = req.params;
  const updatedBatch = await updateBatch(id, req.body);
  return res.status(201).json({ success: true, data: updatedBatch });
};

module.exports = {
  createBatchController: asyncWraper(createBatchController),
  getAllBatchesController: asyncWraper(getAllBatchesController),
  getSingelBatchController: asyncWraper(getSingleBatchController),
  getBatchesByNameController: asyncWraper(getBatchesByNameController),
  updateBatchController: asyncWraper(updateBatchController),
};
