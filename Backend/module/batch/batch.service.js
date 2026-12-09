const AppError = require("../../utils/app-error");
const normalizeField = require("../../utils/normalize-function");
const Course = require("../courses/course.model");
const Batch = require("./batch.model");

// field validation function
function validateFields(data){
  let validFields = ["name", "course", "startDate", "endDate"];
  let invalidFields = Object.keys(data).filter(field => !validFields.includes(field));
  return invalidFields
}

const createBatch = async (data) => {
  if (!data) {
    throw new AppError("Please fill all the required fields", 400);
  }

  const invalidFields = validateFields(data);

  if (invalidFields.length > 0) {
    throw new AppError(`${invalidFields.join(" & ")} are invalid fields`, 400);
  }

  const { name, course, startDate, endDate } = data;

  if (!name || !course || !startDate || !endDate) {
    throw new AppError("Please fill all the required fields", 400);
  }

  const courseExists = await Course.findById(course);

  if (!courseExists) {
    throw new AppError("Course does not exist", 404);
  }

  if (courseExists.status !== "active") {
    throw new AppError("Course is inactive or archived", 400);
  }

  const normalizedName = normalizeField(name);

  const batchExists = await Batch.findOne({
    name: normalizedName,
    course,
  });

  if (batchExists) {
    throw new AppError("Batch name already registered for this course", 409);
  }

  // Date validation
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    throw new AppError("Please provide valid dates", 400);
  }

  // Today validation
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (start < today) {
    throw new AppError("Start date cannot be in the past", 400);
  }

  if (end < today) {
    throw new AppError("End date cannot be in the past", 400);
  }

  // End date validation
  if (end <= start) {
    throw new AppError("End date must be after start date", 400);
  }

  const batch = await Batch.create({
    name: normalizedName,
    course,
    startDate: start,
    endDate: end,
  });

  return batch;
};

const getAllBatches = async () => {
  const batches = await Batch.find({});
  if (batches.length == 0) throw new AppError("Batch not found", 404);
  return batches;
};

const getSingleBatch = async (id) => {
  const batch = await Batch.findById(id).populate("course", "name status");
  if (!batch) throw new AppError("Batch not found", 404);
  return batch;
};

const getBatchesByName = async (name) => {
   const normalizedName = normalizeField(name);
  const batches = await Batch.find({
    name: normalizedName,
  }).populate("course", "name status");

  if (!batches.length) {
    throw new AppError("Batch not found", 404);
  }

  return batches;
};

const updateBatch = async (data, id) => {
  if (!data)
    throw new AppError("At least one field is required for update", 400);
  const batchExists = await Batch.findById(id);
  if (!batchExists) throw new AppError("Batch not found", 404);
  const { name, startDate, endDate } = data;

};

module.exports = {
  createBatch,
  getAllBatches,
  getSingleBatch,
  getBatchesByName
};
