import mongoose, { Schema } from "mongoose";

const instituteSchema = new Schema(
  {
    sl: { type: Number, required: true },
    instituteId: { type: Number, required: true }, // from "id"
    telephone: { type: String, default: null, trim: true },
    mobile: { type: String, trim: true },
    mobileAlternate: { type: String, default: null, trim: true },

    instituteName: { type: String, required: true, trim: true },
    instituteNameBn: { type: String, trim: true },
    eiinNo: { type: String, trim: true },

    year: { type: Number, required: true },

    divisionId: { type: Number },
    divisionName: { type: String, trim: true },
    divisionNameBn: { type: String, trim: true },

    districtId: { type: Number },
    districtName: { type: String, trim: true },
    districtNameBn: { type: String, trim: true },

    thanaId: { type: Number },
    thanaName: { type: String, trim: true },
    thanaNameBn: { type: String, trim: true },

    instituteTypeId: { type: Number },
    instituteTypeName: { type: String, trim: true },
    instituteTypeNameBn: { type: String, trim: true },

    submissionStatus: { type: String, trim: true },
    submissionDate: { type: Date },
    circularExpiryDate: { type: Date },
    verification: { type: String, default: "Not Verified" },

    esurveyConfigId: { type: Number },
    esurveyConfigCircularId: { type: Number },
    esurveyId: { type: Number },

    circularEffectiveDate: { type: Date },
    verifiedBy: { type: String, default: "Not Verified" },

    startDate: { type: Date },
    endDate: { type: Date },

    roleName: { type: String, trim: true },
    roleId: { type: Number, default: null },

    dynamicFormIsEnabled: { type: Boolean, default: null },
    mouzaId: { type: Number },
    mouzaCode: { type: String, trim: true },
    mouzaName: { type: String, trim: true },
    mouzaNameBn: { type: String, trim: true },

    thanaCode: { type: String, trim: true },
    districtCode: { type: String, trim: true },
    divisionCode: { type: String, trim: true },

    orderByReviewerRoleIndex: { type: Number, default: null },
    dateOfSurvey: { type: Date, default: null },

    email: { type: String, trim: true },
    currentDate: { type: Date },

    isSubmissionExpired: { type: Boolean, default: false },
    isSubmissionStarted: { type: Boolean, default: false },
    stopLegacy: { type: Boolean, default: false },
    isGovt: { type: Boolean, default: false },
    isBasicInfoOneSubmitted: { type: Boolean, default: false },
    esurveyDynamicElementFormIsEnabled: { type: Boolean, default: null },
    isCircularExpired: { type: Boolean, default: false },
  },
  { timestamps: true, versionKey: false }
);

const Institute = mongoose.model("Institute", instituteSchema);
export default Institute;
