import express from "express";
import { searchInstitutes } from "../contollers/institute.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = express.Router();

// public routes
router.get("/search", verifyJWT, searchInstitutes);

export default router;
