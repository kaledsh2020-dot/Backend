const express = require("express");
const router  = express.Router();
const { getServices, createService, updateService, deleteService }
  = require("../controllers/serviceController");
const { protect, adminOnly } = require("../middleware/auth");

router.get("/",       getServices);
router.post("/",      protect, adminOnly, createService);   // admin فقط
router.put("/:id",    protect, adminOnly, updateService);
router.delete("/:id", protect, adminOnly, deleteService);

module.exports = router;