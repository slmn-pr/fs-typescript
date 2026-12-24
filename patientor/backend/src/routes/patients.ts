import express from "express";
import patientService from "../services/patientService";
import z from "zod";
import { Gender } from "../types";

const patientSchema = z.object({
  name: z.string().trim().min(1),
  gender: z.enum(Object.values(Gender) as [Gender, ...Gender[]]),
  dateOfBirth: z.string().refine((date) => !isNaN(Date.parse(date)), {
    message: "Invalid date of birth",
  }),
  ssn: z.string().trim().min(1),
  occupation: z.string().trim().min(1),
});
const router = express.Router();

router.get("/", (_req, res) => {
  res.send(patientService.getPatients());
});

router.post("/", (req, res) => {
  const result = patientSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).send({
      error: result.error.issues,
    });
  }

  const addedPatient = patientService.addPatient(result.data);

  return res.status(200).send(addedPatient);
});

export default router;
