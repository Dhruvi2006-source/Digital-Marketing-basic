const express = require("express");
const { getPortfolioData, submitContactMessage } = require("../controllers/portfolioController.js");
const { addProject, updateProject, deleteProject, addExperience, updateExperience, deleteExperience, addEducation, updateEducation, deleteEducation, addService, updateService, deleteService, addSkill, updateSkill, deleteSkill } = require("../controllers/adminController.js");
const multer = require("multer");

const storage = multer.memoryStorage();
const upload = multer({ storage });

const router = express.Router();

router.route("/portfolio").get(getPortfolioData);
router.route("/contact").post(submitContactMessage);
router.route("/projects").post(upload.single("image"), addProject);
router.route("/projects/:id")
  .put(upload.single("image"), updateProject)
  .delete(deleteProject);

router.route("/experiences").post(addExperience);
router.route("/experiences/:id")
  .put(updateExperience)
  .delete(deleteExperience);

router.route("/education").post(addEducation);
router.route("/education/:id")
  .put(updateEducation)
  .delete(deleteEducation);

router.route("/services").post(addService);
router.route("/services/:id")
  .put(updateService)
  .delete(deleteService);

router.route("/skills").post(addSkill);
router.route("/skills/:id")
  .put(updateSkill)
  .delete(deleteSkill);

module.exports = router;
