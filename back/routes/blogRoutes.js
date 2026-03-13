const express = require("express");
const router = express.Router();
const upload = require("../config/multer1");
const {
  getAllBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
  getLatestBlogs,
  getPopularBlogs,
  createBlogWithImage,
} = require("../controller/blog.Controller");
const authUser = require("../middlewares/authUserCommon");

// Public routes
router.get('/', getAllBlogs);
router.get('/latest', getLatestBlogs);
router.get('/popular', getPopularBlogs);
router.get('/:id', getBlogById);

// Admin routes
router.post("/", authUser, createBlog);
router.post("/with-image", authUser, upload.single("image"), createBlogWithImage);
router.put("/:id", authUser, updateBlog);
router.put("/:id/with-image", authUser, upload.single("image"), updateBlog);
router.delete("/:id", authUser, deleteBlog);

module.exports = router;

