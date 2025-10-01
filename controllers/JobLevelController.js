import tbl_joblevel from "../model/JobLevelModel.js";
import { StatusCodes } from "http-status-codes";
import { NotFoundError } from "../errors/customErrors.js";

export const getAllJobLevels = async (req, res) => {
  try {
    const joblevels = await tbl_joblevel.find({});
    res.status(StatusCodes.OK).json({ joblevels });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

export const getJobLevel = async (req, res) => {
  try {
    const { id } = req.params;
    const joblevel = await tbl_joblevel.findById(id);
    if (!joblevel) throw new NotFoundError(`No job level with id : ${id}`);
    res.status(StatusCodes.OK).json({ joblevel });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

export const updateJobLevel = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedJobLevel = await tbl_joblevel.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updatedJobLevel)
      throw new NotFoundError(`No joblevel with id : ${id}`);

    res
      .status(StatusCodes.OK)
      .json({ msg: "Job level modified", joblevel: updatedJobLevel });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

export const deleteJobLevel = async (req, res) => {
  try {
    const { id } = req.params;
    const removedJobLevel = await tbl_joblevel.findByIdAndDelete(id);
    if (!removedJobLevel)
      throw new NotFoundError(`No job level with id : ${id}`);

    res
      .status(StatusCodes.OK)
      .json({ msg: "Job level deleted", joblevel: removedJobLevel });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};
