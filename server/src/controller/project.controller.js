import mongoose from "mongoose";

import { Projects } from "../models/projects.model.js";
// import { imageKit } from "../config/imageKit.js";
import { uploadImageToImageKit } from "../utils/uploadImage.js";
import { imageKit } from "../config/imageKit.js";


//get Recent Project
export const getRecentProject = async (req, res) => {
  try {
    const recentProjects = await Projects.find({}).limit(5);

    res.status(200).json({
      status: true,
      message: "Project retrieve Successful.",
      data: recentProjects,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// get all Project
export const getAllProject = async (req, res) => {
  try {
    const projects = await Projects.find();

    res.status(200).json({
      status: true,
      message: "Projects retrieve Successfully.",
      data: projects,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// get a individual project
export const getProject = async (req, res) => {
  try {
    const params = req.params;

    if (!params) {
      res.status(400).json({
        status: false,
        message: "Request param cannot be empty for get a individual project.",
      });
    }

    const { id } = params;

    if (!id) {
      return res.status(400).json({
        status: false,
        message: "Please provide a Project ID.",
      });
    }

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        status: false,
        message: "Please Provide a valid Project ID.",
      });
    }

    const project = await Projects.findById(id);

    if (!project) {
      return res.status(404).json({
        status: false,
        message: "Project Not Found.",
      });
    }
    return res.status(200).json({
      data: project,
      message: "Project retrieve successfully.",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// add a project
export const createProject = async (req, res) => {
  try {
    const body = req.body;

    if (body === undefined || !body) {
      return res.status(400).json({
        status: false,
        message: "Request body cannot be empty for creating a project.",
      });
    }

    const { name, desc, usedTools, liveUrl, gitLink } = body;
    const uploadFile = req.file;

    const missingfield = [];

    if (!name) missingfield.push("Project Name");
    if (!desc) missingfield.push("Project Description");
    if (!usedTools || usedTools.length === 0) missingfield.push("Used Tools");
    if (!liveUrl) missingfield.push("Live Url");
    if (!uploadFile) missingfield.push("Thumbnail");

    if (!Array.isArray(usedTools)) {
      return res.status(400).json({
        status: false,
        message: "Used Tools field must be a Array.",
      });
    }

    if (missingfield.length > 0) {
      return res.status(400).json({
        status: false,
        message: `${missingfield.join(", ")} cannot be Empty for creating a project.`,
      });
    }

    let conflictFields = "";

    if (await Projects.findOne({ name })) conflictFields = "Project Name";

    if (conflictFields === "") {
      if (await Projects.findOne({ liveUrl })) conflictFields = "Live Url";
    }

    if (conflictFields) {
      return res.status(409).json({
        status: false,
        message: `${conflictFields} is already exist.`,
      });
    }

    let thumbnail = "";
    try {
      thumbnail = await uploadImageToImageKit(
        uploadFile,
        "/portfolio-projects",
      );
    } catch (uploadError) {
      return res.status(500).json({
        status: false,
        message: uploadError.message,
      });
    }

    await Projects.create({
      name,
      desc,
      usedTools,
      liveUrl,
      gitLink,
      thumbnail,
    });

    res.status(201).json({
      status: true,
      message: `${name} project created successfully.`,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// delete a project
export const deleteProject = async (req, res) => {
  try {
    const id = req.params.id;

    if (!id) {
      return res.status(400).json({
        status: false,
        message: "Please Provide a id for deleting a Project.",
      });
    }

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        status: false,
        message:
          "Invalid Project ID found. Please Try again with a valid project ID.",
      });
    }

    const deletedProject = await Projects.findByIdAndDelete(id);

    if (!deletedProject) {
      return res.status(404).json({
        status: false,
        message: "Project Not Found with this project ID.",
      });
    }

    res.status(200).json({
      status: true,
      message: `${deletedProject.name} project deleted successfully.`,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// update a project
export const updateProject = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        status: false,
        message:
          "Project ID not found.Please Provide a Valid Project ID for update a Project.",
      });
    }

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid Project ID. Please Provide a Valid Project ID.",
      });
    }

    const oldProject = await Projects.findById(id);

    if (!oldProject) {
      return res.status(404).json({
        status: false,
        message: "Project Not Found with this ID.",
      });
    }

    const body = req.body ?? {};

    const updates = {};

    if (Object.keys(body).length === 0 && !req.file) {
      return res.status(400).json({
        status: false,
        message:
          "Request body cannot be empty or undefined for updating a Project.",
      });
    }

    for (const field of ["name", "desc", "liveUrl", "gitLink"]) {
      if (!Object.prototype.hasOwnProperty.call(body, field)) continue;

      if (typeof body[field] !== "string") {
        return res.status(400).json({
          status: false,
          message: `${field} must be a string.`,
        });
      }

      const value = body[field].trim();

      if (["name", "desc", "liveUrl"].includes(field) && !value) {
        return res.status(400).json({
          status: false,
          message: `${field} cannot be empty.`,
        });
      }

      updates[field] = value;
    }

    if (Object.prototype.hasOwnProperty.call(body, "usedTools")) {
      let usedTools = body.usedTools;

      if (typeof usedTools === "string") {
        try {
          usedTools = JSON.parse(usedTools);
        } catch {
          return res.status(400).json({
            status: false,
            message: "Used Tools must be a valid JSON Array.",
          });
        }
      }

      if (
        !Array.isArray(usedTools) ||
        usedTools.some((tool) => typeof tool !== "string")
      ) {
        return res.status(400).json({
          status: false,
          message: "Used Tools must be an array of strings.",
        });
      }

      updates.usedTools = usedTools.map((tool) => tool.trim()).filter(Boolean);

      if (updates.usedTools.length === 0) {
        return res.status(400).json({
          status: false,
          message: "Used Tools cannot be empty.",
        });
      }
    }

    const changedData = {};

    for (const [filed, value] of Object.entries(updates)) {
      const oldValue = oldProject[filed];

      const isSame = Array.isArray(value)
        ? value.length === oldValue.length &&
          value.every((tool, index) => tool === oldValue[index])
        : value === oldValue;

      if (!isSame) changedData[filed] = value;
    }

    if (
      changedData.name &&
      (await Projects.findOne({
        name: changedData.name,
        _id: { $ne: id },
      }))
    ) {
      return res.status(409).json({
        status: false,
        message: "Project Name already exists",
      });
    }

    if (
      changedData.liveUrl &&
      (await Projects.findOne({
        liveUrl: changedData.liveUrl,
        _id: { $ne: id },
      }))
    ) {
      return res.status(409).json({
        status: false,
        message: "Live Url already exists.",
      });
    }

    const uploadFile = req.file;

    if (!uploadFile && Object.keys(changedData).length === 0) {
      return res.status(400).json({
        status: false,
        message: "No changed data found.",
      });
    }

    let deleteMessage = "";

    try {
      if (uploadFile) {
        changedData.thumbnail = await uploadImageToImageKit(
          uploadFile,
          "/portfolio-projects",
        );

        if (oldProject.thumbnail) {
          try {
            const oldThumbnail = oldProject.thumbnail
              .split("/")
              .pop()
              .split("?")[0];

            const oldImage = await imageKit.listFiles({
              searchQuery: `name = "${oldThumbnail}"`,
            });

            if (oldImage.length > 0) {
              await imageKit.deleteFile(oldImage[0].fileId);
            }
          } catch (error) {
            deleteMessage = error.message;
          }
        }
      }
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: "image upload failed.",
      });
    }

    await Projects.findByIdAndUpdate(
      id,
      { $set: changedData },
      { new: true, runValidators: true },
    );

    res.status(200).json({
      status: true,
      message: `${oldProject.name} Project is Successfully Updated with 
      ${Object.keys(changedData).join(", ")} fields.`,
      ...(deleteMessage && { deleteMessage }),
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};
