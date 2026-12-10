const AppError = require("../../utils/app-error");
const Batch = require("../batch/batch.model");
const Student = require("../student/studen.model");
const Enrollment = require("./enrollment.model");


function validateFields(fields){
  const allowedFields = ["student", "batch" , "enrolledAt"]
  const invalidFields = Object.keys(fields).filter(field => !allowedFields.includes(field))
  return invalidFields;
}

const createEnrollment = async(data) => {
  if(!data) throw new AppError("Please fill all the required fields");
  const invalidFields = validateFields(data);
  if(invalidFields.length > 0){
    throw new AppError(`${invalidFields.join(" & ")} are invalid fields`, 400)
  }
  const {student, batch} = data

  const isStudentExists = await Student.findById(student)
  if(!isStudentExists){
    throw new AppError("Student not found", 404)
  }
  if(isStudentExists.status !== "active"){
    throw new AppError("Student is inactive", 422)
  }

  const isBatchExists = await Batch.findById(batch);

  if(!isBatchExists){
    throw new AppError("Batch not found", 404)
  }

  if(!isBatchExists.course.status !== "active"){
    throw new AppError("Course is currently inactive", 404)
  }

  if(isBatchExists.status !== "active"){
    throw new AppError("Batch is already active", 422)
  }
  const enrollmentExists = await Enrollment.findOne({
    student,
    batch
  });
  if(enrollmentExists){
    throw new AppError("Student is already enrolled in this batch", 409)
  }

  const enrollment = await Enrollment.create({
    student,
    batch
  });
  return enrollment
}

module.exports = {
  createEnrollment,
}