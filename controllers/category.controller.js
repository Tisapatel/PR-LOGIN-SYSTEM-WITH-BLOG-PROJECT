const Post = require('../models/Post');

exports.categoryPosts = async (req, res) => {
  try {
    const category = req.params.category;

    // Fetch posts for this category (with nested populate)
    const posts = await Post.find({ category })
      .populate('author', 'username')
      .populate('comments.author', 'username')
      .sort({ createdAt: -1 });

    // Featured = latest 3
    const featuredPosts = posts.slice(0, 3);

    // Popular = most liked
    const popularPosts = await Post.find({ category })
      .populate('author', 'username')
      .sort({ likes: -1 })
      .limit(5);

    // Recent comments
    const recentComments = [];
    posts.forEach(p => {
      p.comments.forEach(c => {
        recentComments.push({
          postId: p._id,
          postTitle: p.title,
          author: c.author?.username || 'Unknown',
          body: c.body,
          createdAt: c.createdAt
        });
      });
    });
    recentComments.sort((a, b) => b.createdAt - a.createdAt);
    const latestComments = recentComments.slice(0, 5);

    res.render('./pages/blog/category', {
      category,
      posts,
      featuredPosts,
      popularPosts,
      recentComments: latestComments,
      user: req.user,
      noPosts: posts.length === 0
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};
