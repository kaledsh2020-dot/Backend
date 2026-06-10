const express = require("express");
const router  = express.Router();
const {
  getBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
} = require("../controllers/blogController");
const { protect, adminOnly } = require("../middleware/auth");

router.get("/",       getBlogs);           // عام — أي زائر يشوف المقالات
router.get("/:id",    getBlogById);        // عام — تفاصيل مقالة واحدة
router.post("/",      protect, adminOnly, createBlog);   // admin فقط
router.put("/:id",    protect, adminOnly, updateBlog);
router.delete("/:id", protect, adminOnly, deleteBlog);

module.exports = router;