import tbl_branch from "../model/BranchModel.js";
import { StatusCodes } from "http-status-codes";
import { NotFoundError } from "../errors/customErrors.js";

export const getAllBranchs = async (req, res) => {
  try {
    const branchs = await tbl_branch.find({});
    res.status(StatusCodes.OK).json({ branchs });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

export const branch = async (req, res) => {
  try {
    const { id } = req.params;
    const branch = await tbl_branch.find({ degree_id: id });
    res.status(StatusCodes.OK).json({ branch });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

export const createBranch = async (req, res) => {
  try {
    req.body.college_id = req.user.userId;
    const branch = await tbl_branch.create(req.body);
    res.status(StatusCodes.CREATED).json({ branch });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

export const getBranch = async (req, res) => {
  try {
    const { id } = req.params;
    const branch = await tbl_branch.find({ degree_id: id });
    if (!branch) throw new NotFoundError(`No branch with id : ${id}`);
    res.status(StatusCodes.OK).json({ branch });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

export const update = async (req, res) => {
  try {
    const { branches } = req.body; // Extract branches array directly

    // Ensure branches array exists and is not empty
    if (!branches || !Array.isArray(branches) || branches.length === 0) {
      throw new Error("Branches array is missing or empty");
    }

    // Array to store updated branches
    const updatedBranches = [];

    // Update each branch in the array or add new branch if branch_id is not available
    await Promise.all(
      branches.map(async (branch) => {
        const { branch_id, ...updateData } = branch; // Extract branch_id and other updates

        // If branch_id is available, update the existing branch
        if (branch_id) {
          const updatedBranch = await tbl_branch.findByIdAndUpdate(
            branch_id,
            updateData,
            {
              new: true,
            }
          );
          updatedBranches.push(updatedBranch);
        } else {
          // If branch_id is not available, add a new branch
          const newBranch = new tbl_branch(updateData);
          const savedBranch = await newBranch.save();
          updatedBranches.push(savedBranch);
        }
      })
    );

    res
      .status(StatusCodes.OK)
      .json({ msg: "Branches modified", branches: updatedBranches });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

export const updateBranch = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedBranch = await tbl_branch.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updatedBranch) throw new NotFoundError(`No branch with id : ${id}`);

    res
      .status(StatusCodes.OK)
      .json({ msg: "Branch modified", branch: updatedBranch });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

export const deleteBranch = async (req, res) => {
  try {
    const { id } = req.params;
    const removedBranch = await tbl_branch.findByIdAndDelete(id);
    if (!removedBranch) throw new NotFoundError(`No branch with id : ${id}`);

    res
      .status(StatusCodes.OK)
      .json({ msg: "Branch deleted", branch: removedBranch });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};
