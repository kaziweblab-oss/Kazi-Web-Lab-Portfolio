import mongoose from "mongoose";
import { Technologies } from "../models/technologies.model.js";

// get technologies
export const getTechnologies = async (req, res) => {
  try {
    const technologies = await Technologies.find();

    res.status(200).json({
      status: true,
      message: "Used Technologies collected successfully.",
      data: technologies,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message || "Internal Server Error",
    });
  }
};

// create and update technologies
export const createOrUpdateTechnologies = async (req, res) => {
  try {
    const newTechnologies = req.body;
    if (!newTechnologies || newTechnologies === undefined) {
      return res.status(400).json({
        status: false,
        message: "Please Provide some data for update Technology.",
      });
    }

    if (!Array.isArray(newTechnologies)) {
      return res.status(400).json({
        status: false,
        message: "Technology Data must be an Array.",
      });
    }

    const oldTechnology = await Technologies.findOne();

    const filteredTech = newTechnologies.filter((tech) => {
      return !oldTechnology?.technologies?.some(
        (item) => item.name.toLowerCase() === tech.name.toLowerCase(),
      );
    });

    if (filteredTech.length <= 0) {
      return res.status(400).json({
        status: false,
        message: "No updated Technology was found.",
      });
    }

    await Technologies.findOneAndUpdate(
      {},
      { $push: { technologies: { $each: filteredTech } } },
      { new: true, runValidators: true },
    );

    const updatedTech = filteredTech.map((tech) => tech.name);

    return res.status(200).json({
      status: true,
      message: `Technologies updated successfully. with ${updatedTech.join(", ")} Technologies. `,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message || "Internal Server Error",
    });
  }
};

// remove technologies
export const removeTechnologies = async (req, res) => {
  try {
    const body = req.body;

    if (body === undefined || !body) {
      return res.status(400).json({
        status: false,
        message: "Please Provide some data for Remove Technology.",
      });
    }

    if (!Array.isArray(body)) {
      return res.status(400).json({
        status: false,
        message: "Technologies data must be an Array.",
      });
    }

    const oldTechnology = await Technologies.findOne();

    const removableTech = body.filter((tech) => {
      return oldTechnology?.technologies?.some(
        (item) => item.name.toLowerCase() === tech.toLowerCase(),
      );
    });

    if (!removableTech || removableTech.length <= 0) {
      return res.status(400).json({
        status: false,
        message: "No Technology found for remove.",
      });
    }

    await Technologies.findOneAndUpdate(
      {},
      {
        $pull: { technologies: { name: { $in: removableTech } } },
      },
      { new: true, runValidators: true },
    );

    return res.status(200).json({
      status: true,
      message: `${removableTech.join(", ")} technologies are removed.`,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message || "Internal Server Error",
    });
  }
};
