import prisma from '../utils/prisma-client.js';

const createAuthor = async (req, res) => {
  try {
    const { name, bio } = req.body;

    const author = await prisma.authors.create({
      data: { name, bio },
    });

    res.status(201).json(author);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not create author" });
  }
};


 const getAuthors = async (req, res) => {
  try {
    const authors = await prisma.authors.findMany();
    res.json(authors);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not fetch authors" });
  }
};


const getAuthorById = async (req, res) => {
  try {
    const { id } = req.params;

    const author = await prisma.authors.findUnique({
      where: { id: parseInt(id) },
    });

    if (!author) return res.status(404).json({ error: "Author not found" });

    res.json(author);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not fetch author" });
  }
};
export {createAuthor, getAuthors,getAuthorById};