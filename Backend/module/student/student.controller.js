const asyncWraper = require("../../utils/error-handler");
const {
  registerStudent,
  getAllStudents,
  getSingleStudent,
  updateStudent,
  activateStudent,
  inActiveStudent
} = require("./sudent.service");

const registerStudentController = async (req, res) => {
  const student = await registerStudent(req.body);
  return res.status(201).json({ success: true, data: student });
};

const getAllStudentsController = async (req, res) => {
  const students = await getAllStudents();
  return res.status(200).json({ success: true, data: students });
};

const getSingleStudentController = async (req, res) => {
  const { id } = req.params;
  const student = await getSingleStudent(id);
  return res.status(200).json({ success: true, data: student });
};

const updateStudentController = async(req, res) => {
  const {id} = req.params;
  const student = await updateStudent(id, req.body);
  return res.status(201).json({success: true, data: student})
}

const activateStudentController = async (req , res) => {
  const {id} = req.params
  const active = await activateStudent(id)
  return res.status(200).json({
    success: true , data : active
  })
}

const inActiveStudentController = async (req , res) => {
  const {id} = req.params
  const inactive = await inActiveStudent(id)
  return res.status(201).json({
    success : true , data : inactive
  })
}

module.exports = {
  registerStudentController: asyncWraper(registerStudentController),
  getAllStudentsController: asyncWraper(getAllStudentsController),
  getSingleStudentController: asyncWraper(getSingleStudentController),
  updateStudentController: asyncWraper(updateStudentController),
  activateStudentController: asyncWraper(activateStudentController),
  inActiveStudentController: asyncWraper(inActiveStudentController),
};
