const asyncWraper = require("../../utils/error-handler");
const { createBatch } = require("./batch.service");


const createBatchController = async(req, res) => {
  const batch = await createBatch(req.body);
  return res.status(201).json({success: true, data: batch})
}

module.exports = {
  createBatchController: asyncWraper(createBatchController)
}