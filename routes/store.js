const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middlewares/authmiddlewares');
const Posts = require('../models/sale'); 

router.get('/', requireAuth, async function(req, res, next) {
    try {
        const allPosts = await Posts.find().sort({ createdAt: -1 }).populate('user');

        // 🔍 DEBUG LOGS
        console.log("--- DEBUGGING POSTS POPULATION ---");
        if (allPosts.length > 0) {
            console.log("First post raw 'user' field data:", allPosts[0].user);
        } else {
            console.log("No posts found in database.");
        }

        res.render('store', { 
            user: req.session.user, 
            posts: allPosts 
        });
    } catch (error) {
        next(error); 
    }
});

module.exports = router;