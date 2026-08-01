const express = require('express');
const router = express.Router();
const { getPosts, getPost, createPost, updatePost, deletePost } = require('../controllers/postController');
const { getComments, addComment, deleteComment } = require('../controllers/commentController');
const { protect } = require('../middleware/auth');

// Post routes
router.route('/').get(getPosts).post(protect, createPost);
router.route('/:id').get(getPost).put(protect, updatePost).delete(protect, deletePost);

// Nested comment routes
router.route('/:postId/comments').get(getComments).post(protect, addComment);
router.route('/:postId/comments/:commentId').delete(protect, deleteComment);

module.exports = router;
