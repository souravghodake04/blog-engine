const express = require("express");
const router = express.Router();
const prisma = require("../db");
const { generateSlug } = require("../helpers/slugify");

// GET all posts
router.get("/", async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: "desc" },
    });
    return res.status(200).json({ posts });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// POST create new post
router.post("/", async (req, res) => {
  const { title, image, description } = req.body;

  if (!title || !image || !description) {
    return res.status(400).json({
      error: "Validation failed",
      message: "title, image, and description are all required.",
    });
  }

  const slug = generateSlug(title);

  try {
    const post = await prisma.post.create({
      data: { title, slug, image, description },
    });
    return res.status(201).json({ message: "Post created successfully.", post });
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({
        error: "Slug conflict",
        message: `A post with slug "${slug}" already exists.`,
      });
    }
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// GET single post by slug
router.get("/:slug", async (req, res) => {
  try {
    const post = await prisma.post.findUnique({
      where: { slug: req.params.slug },
    });
    if (!post) {
      return res.status(404).json({
        error: "Not Found",
        message: "Post not found",
      });
    }
    return res.status(200).json({ message: "Post retrieved successfully.", post });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;