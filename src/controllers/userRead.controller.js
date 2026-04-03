import { prisma } from "../utils/prisma-client.js";
import { generateToken } from '../utils/json.js';

const getUserReadById = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const record = await prisma.userRead.findUnique({
      where: { id: Number(id) },
      include: {
        user: { select: { id: true, name: true, email: true } },
        book: true
      }
    });

    if (!record || record.userId !== userId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    res.json(record);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const addUserRead = async (req, res) => {
  try {
    const userId =req.user.id;
    const { bookId } = req.body;

    const exists = await prisma.userRead.findFirst({
      where: { userId, bookId },
    });
    if (exists) return res.status(409).json({ message: "Already added" });

    const record = await prisma.userRead.create({
      data: { userId, bookId, status: "Want to Read" },
    });
    res.status(201).json(record);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


const updateUserRead = async (req, res) => {
  try {
    const userId =req.user.id;;
    const { id } = req.params;
    const data = req.body;

    const record = await prisma.userRead.findUnique({ where: { id: Number(id) } });
    if (!record || record.userId !== userId)
      return res.status(403).json({ message: "Not authorized" });

    const updated = await prisma.userRead.update({
      where: { id: Number(id) },
      data,
    });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const deleteUserRead = async (req, res) => {
  try {
    const userId =req.user.id;
    const { id } = req.params;

    const record = await prisma.userRead.findUnique({ where: { id: Number(id) } });
    if (!record || record.userId !== userId)
      return res.status(403).json({ message: "Not authorized" });

    await prisma.note.deleteMany({ where: { userReadId: Number(id) } });
    await prisma.userRead.delete({ where: { id: Number(id) } });

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


const updateStatus = async (req, res) => {
  try {
    const userId =req.user.id;
    const { id } = req.params;
    const { status } = req.body;

    if (!["Want to Read", "Reading", "Finished"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const record = await prisma.userRead.findUnique({ where: { id: Number(id) } });
    if (!record || record.userId !== userId)
      return res.status(403).json({ message: "Not authorized" });

    const updated = await prisma.userRead.update({
      where: { id: Number(id) },
      data: { status },
    });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export {getUserReadById,addUserRead,updateUserRead,deleteUserRead,updateStatus};