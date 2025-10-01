import tbl_jobcollegepost from "../model/JobCollegeModel.js";
import { StatusCodes } from "http-status-codes";
import { NotFoundError } from "../errors/customErrors.js";

export const getAllJobColleges = async (req, res) => {
  try {
    const jobcolleges = await tbl_jobcollegepost.find({});
    res.status(StatusCodes.OK).json({ jobcolleges });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

export const getJobCollege = async (req, res) => {
  try {
    const { id } = req.params;
    const jobcollege = await tbl_jobcollegepost.findById(id);
    if (!jobcollege) throw new NotFoundError(`No jobcollege with id : ${id}`);
    res.status(StatusCodes.OK).json({ jobcollege });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

export const updateJobCollege = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedJobCollege = await tbl_jobcollegepost.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
      }
    );

    if (!updatedJobCollege)
      throw new NotFoundError(`No jobcollege with id : ${id}`);

    res
      .status(StatusCodes.OK)
      .json({ msg: "Job college modified", jobcollege: updatedJobCollege });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

export const deleteJobCollege = async (req, res) => {
  try {
    const { id } = req.params;
    const removedJobCollege = await tbl_jobcollegepost.findByIdAndDelete(id);
    if (!removedJobCollege)
      throw new NotFoundError(`No job college with id : ${id}`);

    res
      .status(StatusCodes.OK)
      .json({ msg: "Job college deleted", jobcollege: removedJobCollege });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};
