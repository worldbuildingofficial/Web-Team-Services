import { z } from "zod";
import { SERVICE_FORM_OPTIONS } from "./services";

export const contactEnquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be 100 characters or fewer."),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => {
        const digits = val.replace(/\D/g, "");
        return /^[+\d\s()-]+$/.test(val) && digits.length >= 8 && digits.length <= 15;
      },
      { message: "Please enter a valid phone number (8 to 15 digits)." }
    ),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  company: z
    .string()
    .trim()
    .max(120, "Company name must be 120 characters or fewer.")
    .optional()
    .default(""),
  service: z.enum(SERVICE_FORM_OPTIONS, {
    message: "Please select the required service.",
  }),
  budget: z
    .string()
    .trim()
    .max(80, "Budget note must be 80 characters or fewer.")
    .optional()
    .default(""),
  description: z
    .string()
    .trim()
    .min(15, "Please describe your project (at least 15 characters).")
    .max(2000, "Project description must be 2000 characters or fewer."),
  website: z.string().max(0, "Invalid submission.").optional().default(""),
  formStartedAt: z.number().optional(),
});

export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>;
