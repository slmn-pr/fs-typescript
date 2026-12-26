"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const patientService_1 = __importDefault(require("../services/patientService"));
const zod_1 = __importDefault(require("zod"));
const types_1 = require("../types");
const patientSchema = zod_1.default.object({
    name: zod_1.default.string().trim().min(1),
    gender: zod_1.default.enum(Object.values(types_1.Gender)),
    dateOfBirth: zod_1.default.string().refine((date) => !isNaN(Date.parse(date)), {
        message: "Invalid date of birth",
    }),
    ssn: zod_1.default.string().trim().min(1),
    occupation: zod_1.default.string().trim().min(1),
});
const router = express_1.default.Router();
router.get("/", (_req, res) => {
    res.send(patientService_1.default.getPatients());
});
router.post("/", (req, res) => {
    const result = patientSchema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).send({
            error: result.error.issues,
        });
    }
    const addedPatient = patientService_1.default.addPatient(result.data);
    return res.status(200).send(addedPatient);
});
exports.default = router;
