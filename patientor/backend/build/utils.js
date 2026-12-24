"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toNewPatient = void 0;
const types_1 = require("./types");
const isString = (text) => {
    return typeof text === "string" || text instanceof String;
};
const isDate = (date) => {
    return Boolean(Date.parse(date));
};
const isGender = (param) => {
    return Object.values(types_1.Gender).some((gender) => gender === param);
};
const parseName = (name) => {
    if (!isString(name) || name.trim().length === 0) {
        throw new Error("Incorrect or missing name");
    }
    return name;
};
const parseDateOfBirth = (dateOfBirth) => {
    if (!isString(dateOfBirth) || !isDate(dateOfBirth)) {
        throw new Error("Incorrect or missing date of birth");
    }
    return dateOfBirth;
};
const parseSSN = (ssn) => {
    if (!isString(ssn) || ssn.trim().length === 0) {
        throw new Error("Incorrect or missing SSN");
    }
    return ssn;
};
const parseGender = (gender) => {
    if (!isString(gender) || !isGender(gender)) {
        throw new Error("Incorrect or missing gender");
    }
    return gender;
};
const parseOccupation = (occupation) => {
    if (!isString(occupation) || occupation.trim().length === 0) {
        throw new Error("Incorrect or missing occupation");
    }
    return occupation;
};
const toNewPatient = (object) => {
    if (!object || typeof object !== "object") {
        throw new Error("Incorrect or missing data");
    }
    if (!("name" in object) ||
        !("dateOfBirth" in object) ||
        !("ssn" in object) ||
        !("gender" in object) ||
        !("occupation" in object)) {
        throw new Error("Missing required fields");
    }
    return {
        name: parseName(object.name),
        dateOfBirth: parseDateOfBirth(object.dateOfBirth),
        ssn: parseSSN(object.ssn),
        gender: parseGender(object.gender),
        occupation: parseOccupation(object.occupation),
    };
};
exports.toNewPatient = toNewPatient;
