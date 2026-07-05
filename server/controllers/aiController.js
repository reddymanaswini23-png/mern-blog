const { generateBlog } = require("../services/geminiService");

exports.generateAI = async (req, res) => {
  try {
    const { topic } = req.body;

    const blog = await generateBlog(topic);

    res.json({
      blog,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};