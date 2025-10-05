// controllers/seller.controller.js
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import Institute from "../models/institute.model.js";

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

export { searchInstitutes };
