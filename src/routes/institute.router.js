import express from "express";
import {
  searchInstitutes,
  sendInstituteEmail,
} from "../contollers/institute.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = express.Router();

// public routes
router.get("/search", verifyJWT, searchInstitutes);
router.post("/send-email", verifyJWT, sendInstituteEmail);

export default router;
