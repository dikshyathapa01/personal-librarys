import { prisma } from '../utils/prisma-client.js';

// Create Note
export const createNote = async (req, res) => {
  try {
    const data = req.body; // expects { content, userId }
    const note = await prisma.note.create({ data });
    res.status(201).json(note);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get all Notes
export const getAllNotes = async (req, res) => {
  try {
    const notes = await prisma.note.findMany({ include: { User: true } });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single Note by ID
export const getNoteById = async (req, res) => {
  try {
    const { id } = req.params;
    const note = await prisma.note.findUnique({
      where: { id: Number(id) },
      include: { User: true },
    });
    if (!note) return res.status(404).json({ error: 'Not found' });
    res.json(note);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Note
export const updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const updated = await prisma.note.update({
      where: { id: Number(id) },
      data,
    });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete Note
export const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.note.delete({ where: { id: Number(id) } });
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
