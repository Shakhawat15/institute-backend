import express from "express";
import { searchInstitutes } from "../contollers/institute.controller.js";

const router = express.Router();

// public routes
router.get("/search", searchInstitutes);

export default router;
