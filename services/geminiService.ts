import { GoogleGenAI, Type, Schema } from "@google/genai";
import { StudentData } from "../types";

const studentSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    firstName: { type: Type.STRING, description: "First name of the student" },
    lastName: { type: Type.STRING, description: "Last name of the student" },
    fatherName: { type: Type.STRING, description: "Father's name" },
    studentId: { type: Type.STRING, description: "A 9-digit student ID number, starting with 400, 401, or 402" },
    nationalId: { type: Type.STRING, description: "A 10-digit national ID number" },
    degreeLevel: { type: Type.STRING, description: "Academic degree (e.g. Bachelor's, Master's, PhD)" },
    major: { type: Type.STRING, description: "Field of study (e.g. Computer Science, Architecture)" },
    expiryDate: { type: Type.STRING, description: "Card expiration date in YYYY/MM/DD format, 2 years from now" },
    isVirtual: { type: Type.BOOLEAN, description: "Whether the student is an online/distance learner" },
    academicYear: { type: Type.STRING, description: "Current academic year, e.g. 2024-2025" },
    issueDate: { type: Type.STRING, description: "Today's date in YYYY/MM/DD format" }
  },
  required: ["firstName", "lastName", "fatherName", "studentId", "nationalId", "degreeLevel", "major", "expiryDate", "isVirtual", "academicYear", "issueDate"],
};

export const generateStudentProfile = async (): Promise<Partial<StudentData>> => {
  try {
    // Initialize inside the function to avoid top-level execution issues
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate a realistic student profile for an Islamic Azad University student (translated to English). Use typical Iranian names. Decide randomly if they are a virtual student.",
      config: {
        responseMimeType: "application/json",
        responseSchema: studentSchema,
        temperature: 0.8,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    return JSON.parse(text) as Partial<StudentData>;
  } catch (error) {
    console.error("Gemini generation error:", error);
    throw error;
  }
};