import tbl_student from "../model/StudentModel.js";
import tbl_application from "../model/ApplicationModel.js";
import tbl_degree from "../model/Degree_Model.js";
import tbl_branch from "../model/BranchModel.js";
import tbl_tpo from "../model/TPOModel.js";
import tbl_college from "../model/CollegeModel.js";
import { StatusCodes } from "http-status-codes";
import { NotFoundError } from "../errors/customErrors.js";
import { hashPassword } from "../utils/passwordUtils.js";

export const getAllStudents = async (req, res) => {
  try {
    if (req.user.role === "TPO") {
      const tpo = await tbl_tpo.findById(req.user.userId);
      const students = await tbl_student.find({
        college_id: tpo.tpo_college_id,
        degree_id: tpo.tpo_degree,
      });
      const college = await tbl_college.find({ _id: tpo.tpo_college_id });
      const degree = await tbl_degree.find({ college_id: tpo.tpo_college_id });
      const branch = await tbl_branch.find({ college_id: tpo.tpo_college_id });
      res.status(StatusCodes.OK).json({ students, degree, branch, college });
    }
    if (req.user.role === "College") {
      const students = await tbl_student.find({ college_id: req.user.userId });
      const degree = await tbl_degree.find({ college_id: req.user.userId });
      const branch = await tbl_branch.find({ college_id: req.user.userId });
      const college = await tbl_college.find({ _id: req.user.userId });
      res.status(StatusCodes.OK).json({ students, degree, branch, college });
    }
    if (req.user.role === "University") {
      const students = await tbl_student.find({
        university_id: req.user.userId,
      });
      const college = await tbl_college.find({
        college_university_id: req.user.userId,
      });
      const degree = await tbl_degree.find({});
      const branch = await tbl_branch.find({});
      res.status(StatusCodes.OK).json({ students, degree, branch, college });
    }
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

export const createStudent = async (req, res) => {
  try {
    const hashedPassword = await hashPassword(req.body.student_password);
    req.body.student_password = hashedPassword;

    const student = await tbl_student.create(req.body);
    res.status(StatusCodes.CREATED).json({ msg: "Student created" });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

export const getStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await tbl_student.findById(id);
    if (!student) throw new NotFoundError(`No student with id : ${id}`);
    res.status(StatusCodes.OK).json({ student });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

export const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedStudent = await tbl_student.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updatedStudent) throw new NotFoundError(`No student with id : ${id}`);

    res
      .status(StatusCodes.OK)
      .json({ msg: "Student modified", student: updatedStudent });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

export const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const removedStudent = await tbl_student.findByIdAndDelete(id);
    if (!removedStudent) throw new NotFoundError(`No student with id : ${id}`);

    await tbl_application.deleteMany({
      student_id: removedStudent._id,
    });

    res.status(StatusCodes.OK).json({
      msg: "Student and associated data deleted",
      student: removedStudent,
    });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

export const updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.params;

    const updatedStudent = await tbl_student.findByIdAndUpdate(
      id,
      { student_status: status },
      {
        new: true,
      }
    );

    if (!updatedStudent) throw new NotFoundError(`No student with id: ${id}`);

    res
      .status(StatusCodes.OK)
      .json({ msg: "Student status modified", student: updatedStudent });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

export const updateMultipleStatuses = async (req, res) => {
  try {
    const { studentIds, status } = req.body;

    // Assuming tbl_student is correctly imported and defined
    const updatedStudents = await tbl_student.updateMany(
      { _id: { $in: studentIds } },
      { $set: { student_status: status } }, // Use $set to update specific fields
      { new: true }
    );

    if (updatedStudents.nModified === 0) {
      throw new NotFoundError(`No students found with the provided IDs`);
    }

    res.status(StatusCodes.OK).json({
      msg: "Students statuses modified",
      updatedCount: updatedStudents.nModified,
    });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};
