const multer = require('multer');
const path = require('path');
const Blog = require('../models/Blog');

// Configure storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploadBlogs/blogs/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'blog-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// File filter to accept only images
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPEG, PNG, GIF, and WebP images are allowed.'), false);
  }
};

// Configure multer
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
});

// Helper function to normalize image URLs
const normalizeImageUrl = (image, req) => {
  if (!image || image.trim() === '') {
    return '';
  }
  
  // If already a full URL, return as is
  if (image.startsWith('http://') || image.startsWith('https://')) {
    return image;
  }
  
  // Extract filename from various formats
  let filename = image;
  // Remove full URL parts if included
  filename = filename.replace(/^https?:\/\/[^\/]+/, '');
  // Remove leading slashes and path separators
  filename = filename.replace(/^[\\\/]+/, '');
  filename = filename.replace(/^.*[\\\/]/, '');
  
  // Construct full URL
  const baseUrl = req ? `${req.protocol}://${req.get('host')}` : 'http://localhost:5000';
  return `${baseUrl}/uploads/blogs/${filename}`;
};

// Get all published blogs
exports.getAllBlogs = async (req, res) => {
  try {
    const { category, search, page = 1, limit = 10, sort = "latest" } =
      req.query;
    
    let query = { isPublished: true };
    
    // Filter by category
    if (category && category !== 'All') {
      query.category = category;
    }
    
    // Search functionality (title, content, tags)
    if (search) {
      const regex = new RegExp(search, "i");
      query.$or = [
        { title: regex },
        { content: regex },
        { tags: regex },
      ];
    }

    // Sorting options
    let sortOption = { createdAt: -1 }; // latest
    if (sort === "oldest") {
      sortOption = { createdAt: 1 };
    } else if (sort === "popular") {
      sortOption = { views: -1 };
    } else if (sort === "title_asc") {
      sortOption = { title: 1 };
    } else if (sort === "title_desc") {
      sortOption = { title: -1 };
    }
    
    const blogs = await Blog.find(query)
      .sort(sortOption)
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    // Normalize image URLs
    const normalizedBlogs = blogs.map(blog => ({
      ...blog.toObject(),
      image: normalizeImageUrl(blog.image, req)
    }));
    
    const count = await Blog.countDocuments(query);
    
    res.json({
      success: true,
      blogs: normalizedBlogs,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching blogs',
      error: error.message
    });
  }
};

// Get single blog by ID
exports.getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found'
      });
    }
    
    // Increment views
    blog.views += 1;
    await blog.save();
    
    // Normalize image URL
    const normalizedBlog = {
      ...blog.toObject(),
      image: normalizeImageUrl(blog.image, req)
    };
    
    res.json({
      success: true,
      blog: normalizedBlog
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching blog',
      error: error.message
    });
  }
};

// Create new blog (Admin)
exports.createBlog = async (req, res) => {
  try {
    const { title, content, author, category, image, tags } = req.body;
    
    const blog = new Blog({
      title,
      content,
      author,
      category,
      image: image || '', // ← FIX: Don't use placeholder
      tags
    });
    
    await blog.save();
    
    res.status(201).json({
      success: true,
      message: 'Blog created successfully',
      blog
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating blog',
      error: error.message
    });
  }
};

// Update blog (Admin)
exports.updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Blog updated successfully',
      blog
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating blog',
      error: error.message
    });
  }
};

// Delete blog (Admin)
exports.deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Blog deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting blog',
      error: error.message
    });
  }
};

// Get latest blogs
exports.getLatestBlogs = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 5;
    
    const blogs = await Blog.find({ isPublished: true })
      .sort({ createdAt: -1 })
      .limit(limit)
      .select('title author category createdAt image');
    
    // Normalize image URLs
    const normalizedBlogs = blogs.map(blog => ({
      ...blog.toObject(),
      image: normalizeImageUrl(blog.image, req)
    }));
    
    res.json({
      success: true,
      blogs: normalizedBlogs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching latest blogs',
      error: error.message
    });
  }
};

// Get popular blogs
exports.getPopularBlogs = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 5;
    
    const blogs = await Blog.find({ isPublished: true })
      .sort({ views: -1 })
      .limit(limit)
      .select('title author category views createdAt image');
    
    // Normalize image URLs
    const normalizedBlogs = blogs.map(blog => ({
      ...blog.toObject(),
      image: normalizeImageUrl(blog.image, req)
    }));
    
    res.json({
      success: true,
      blogs: normalizedBlogs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching popular blogs',
      error: error.message
    });
  }
};

// Create blog with image upload - FIXED VERSION
exports.createBlogWithImage = async (req, res) => {
  try {
    const { title, content, author, category, tags } = req.body;
    
    // Validate required fields
    if (!title || !content || !author) {
      return res.status(400).json({
        success: false,
        message: 'Title, content, and author are required fields'
      });
    }
    
    // Get image URL from uploaded file
    let imageUrl = '';
    if (req.file) {
      // Create URL for uploaded image
      imageUrl = `${req.protocol}://${req.get('host')}/uploads/blogs/${req.file.filename}`;
    }
    
    // Parse tags if provided
    let parsedTags = [];
    if (tags) {
      if (typeof tags === 'string') {
        parsedTags = tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
      } else if (Array.isArray(tags)) {
        parsedTags = tags;
      }
    }
    
    // Set default category if not provided
    const blogCategory = category || 'General';
    
    const blog = new Blog({
      title: title.trim(),
      content: content.trim(),
      author: author.trim(),
      category: blogCategory,
      image: imageUrl,
      tags: parsedTags
    });
    
    await blog.save();
    
    // Normalize image URL in response
    const normalizedBlog = {
      ...blog.toObject(),
      image: normalizeImageUrl(blog.image, req)
    };
    
    res.status(201).json({
      success: true,
      message: 'Blog created successfully with image',
      blog: normalizedBlog
    });
  } catch (error) {
    console.error('Error creating blog:', error);
    res.status(400).json({
      success: false,
      message: 'Error creating blog',
      error: error.message
    });
  }
};

// Note: You need to export upload if you want to use it in routes
module.exports.upload = upload;