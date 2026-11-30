const AppError = require("../../utils/app-error");
const normalizeField = require("../../utils/normalize-function");
const Student = require("./studen.model");

function validateFields(fields){
  const allowedFields = ["fullName", "email", "contactNumber", "address"];
  const invalidFields = Object.keys(fields).filter(
    (field) => !allowedFields.includes(field),
  );
  return invalidFields
}

const registerStudent = async (data) => {
  if (!data) {
    throw new AppError("Please provide some data", 400);
  }
  const invalidFields = validateFields(data)
  
  if(invalidFields.length > 0){
    throw new AppError(`Invalid fields: ${invalidFields.join(", ")}`, 400);
  }
  const { fullName, email, contactNumber, address } = data;

  if (!fullName || !email || !contactNumber) {
    throw new AppError("Please fill the required fields", 400);
  }
  const normalizedEmail = normalizeField(email);
  const studentExists = await Student.findOne({ email: normalizedEmail });
  if (studentExists) {
    throw new AppError("Email already exists", 409);
  }
  const student = await Student.create({
    fullName,
    email: normalizedEmail,
    contactNumber,
    address
  });
  return student;
};

const getAllStudents = async(id) => {
  const students = await Student.find()
  if(students.length === 0){
    throw new AppError("No record found", 404)
  }
  return students
}

const getSingleStudent = async(id) => {
  const student = await Student.findById(id)
  return student 
}

const updateStudent = async(id, data) => {
  if (!data) throw new AppError("At least one field is required", 400);
  const invalidFields = validateFields(data)

  if(invalidFields.length > 0){
    throw new AppError(`Invalid fields: ${invalidFields.join(", ")}`, 400);
  }
  const student = await Student.findById(id)

  if(!student) throw new AppError("Student not found", 404);

  const { fullName, email, contactNumber, address } = data;

  if (email !== undefined) {
    const studentExists = await Student.findOne({
      email,
      _id: { $ne: student._id },
    });
    if(studentExists) throw new AppError("Email already registered", 409);

    student.email = email;
  }
  if(fullName !== undefined){
    student.fullName = fullName;
  }
  if(contactNumber !== undefined){
    student.contactNumber = contactNumber;
  }
  if(address !== undefined){
    student.address = address
  }
  await student.save();
  return student;
}

const activateStudent = async (id) => {
  const student = await Student.findById(id)
  if(!student){
    throw new AppError("Student not found", 404)
  }
  if(student.status == "active"){
    throw new AppError("this student is already active", 400)
  }

  student.status = "active"
  await student.save()
  return student
}

const inActiveStudent = async (id) => {
  const student = await Student.findById(id)
  if(student.status == "inactive"){
    throw new AppError("Student is inactive", 400)
  }

  student.status = "inactive"
  await student.save()
  return student
}

module.exports = {
  registerStudent,
  getAllStudents,
  getSingleStudent,
  updateStudent,
  activateStudent,
  inActiveStudent,
};