import { prisma } from '../utils/prisma-client.js';

const createGenre = async (req, res) => {
  try {
    const genre = await prisma.genres.create({
      data: { name:req.body.name},
    });
    res.status(201).json(genre);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not create genre" });
  }
};

const getAllGenres = async (req, res) => {
  try {
    const genres = await prisma.genres.findMany({ where: {
      books: books
    } 
    });
    res.json(genres);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not fetch genres" });
  }
};

const getGenreById = async (req, res) => {
  try {
    const genre = await prisma.genres.findUnique({
      where: { id: parseInt(req.params.id) },
      include: { books: true },
    });
    if (!genre) return res.status(404).json({ error: "Genre not found" });
    res.json(genre);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not fetch genre" });
  }
};

const updateGenre = async (req, res) => {
  try {
    const { name } = req.body;
    const genre = await prisma.genres.update({
      where: { id: parseInt(req.params.id) },
      data: { name },
    });
    res.json(genre);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not update genre" });
  }
};

const deleteGenre = async (req, res) => {
  try {
    await prisma.genres.delete({
      where: { id: parseInt(req.params.id) },
    });
    res.json({ message: "Genre deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not delete genre" });
  }
};

export {
  createGenre,
  getAllGenres,
  getGenreById,
  updateGenre,
  deleteGenre,
};
