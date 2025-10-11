// controllers/seller.controller.js
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import Institute from "../models/institute.model.js";
import nodemailer from "nodemailer";

// Create Seller + User
const searchInstitutes = asyncHandler(async (req, res) => {
  const { division, district, thana, instituteType, managementType, eiin } =
    req.query;

  // Build dynamic query object
  let query = {};

  if (division) query.divisionName = division;
  if (district) query.districtName = district;
  if (thana) query.thanaName = thana;
  if (instituteType) query.instituteTypeName = instituteType;
  if (managementType) query.isGovt = managementType == "Govt" ? true : false;
  if (eiin) query.eiinNo = eiin;

  const institutes = await Institute.find(query);

  if (!institutes || institutes.length === 0) {
    // Return error as JSON directly
    return res.status(404).json({
      success: false,
      message: "No institutes found with given filters",
      data: [],
    });
  }

  return res
    .status(200)
    .json(new ApiResponse(200, institutes, "Institutes fetched successfully"));
});

const sendInstituteEmail = asyncHandler(async (req, res) => {
  const { to, subject, message } = req.body;
  console.log("====================================");
  console.log(to, subject, message);
  console.log("====================================");
  // Basic validation
  if (!to || !subject || !message) {
    return res
      .status(400)
      .json({ success: false, message: "Missing required email fields" });
  }

  try {
    // ✅ Configure mail transporter
    const transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST || "smtp.gmail.com",
      port: process.env.MAIL_PORT || 587,
      secure: false, // use true for 465
      auth: {
        user: process.env.MAIL_USER, // e.g. your Gmail or business email
        pass: process.env.MAIL_PASS, // app password or SMTP key
      },
    });

    // ✅ Define email options
    const mailOptions = {
      from: `"Institute Portal" <${process.env.MAIL_USER}>`,
      to,
      subject,
      text: message,
    };

    // ✅ Send email
    await transporter.sendMail(mailOptions);

    return res
      .status(200)
      .json(new ApiResponse(200, null, "Email sent successfully"));
  } catch (error) {
    console.error("❌ Email sending failed:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to send email",
      error: error.message,
    });
  }
});

export { searchInstitutes, sendInstituteEmail };
