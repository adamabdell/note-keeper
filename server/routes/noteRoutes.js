import { Router } from "express";
import { listNotes, addNote, deleteNote } from "../controllers/noteController.js";

const router = Router();

router.get("/", listNotes)

router.post("/", addNote);

router.delete("/:id", deleteNote);

export default router;