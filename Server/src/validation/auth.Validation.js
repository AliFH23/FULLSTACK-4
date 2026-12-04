import Joi from "joi";

export const registerSchema = Joi.object({
  name: Joi.string().min(3).max(200).required().messages({
    "string.min": "Name must be at least 3 characters",
    "any.required": "Name is required",
  }),
  email: Joi.string().email().required().messages({
    "string.email": "Please enter a valid email",
    "any.required": "Email is required",
  }),
  password: Joi.string().min(6).required().messages({
    "string.min": "Password must be at least 6 characters",
    "any.required": "Password is required",
  }),
  role: Joi.string().valid("user", "trader").default("user").messages({
    "any.only": "Role must be user or trader",
  }),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});