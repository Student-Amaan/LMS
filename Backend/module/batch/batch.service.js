const AppError = require("../../utils/app-error");
const normalizeField = require("../../utils/normalize-function");
const Course = require("../courses/course.model");
const Batch = require("./batch.model");

// field validation function
function validateFields(data) {
  let validFields = ["name", "course", "startDate", "endDate"];
  let invalidFields = Object.keys(data).filter(
    (field) => !validFields.includes(field),
  );
  return invalidFields;
}

function validateDate(startDate, endDate) {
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
  return {start, end}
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

  const {start, end} = validateDate(startDate, endDate)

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

const updateBatch = async (id, data) => {
  if (!data)
    throw new AppError("At least one field is required for update", 400);

  const allowedFields = ["startDate", "endDate"];
  const invalidFields = Object.keys(data).filter(
    (field) => !allowedFields.includes(field),
  );

  if (invalidFields.length > 0) {
    throw new AppError(`Only ${allowedFields.join(" & ")} are allowed to update`, 400);
  }

  const { startDate, endDate } = data;
  if(!startDate || !endDate){
    throw new AppError("At least one field is required to update", 400)
  }

  const batchExists = await Batch.findById(id);

  if (!batchExists) throw new AppError("Batch not found", 404);

  if(batchExists.status !== "upcoming"){
    throw new AppError("Only upcomping batches can be updated", 422)
  }

  const {start, end} = validateDate(startDate, endDate);
  
  batchExists.startDate = start;
  batchExists.endDate = end;
  await batchExists.save();
  return batchExists

};

const activatBatch = async(id) => {
  const batch = await Batch.findById(id);
  if(!batch) throw new AppError("Batch not found", 404);

  if(batch.status !== "upcoming"){
    throw new AppError("Only upcoming batch can be activated", 422)
  }

  const course = await Course.findById(batch.course);
  if(!course){
    throw new AppError("Course not found", 404)
  }
  if(course.status !== "active"){
    throw new AppError("This course is currently inactive", 422)
  }
  
}

module.exports = {
  createBatch,
  getAllBatches,
  getSingleBatch,
  getBatchesByName,
  updateBatch
};
