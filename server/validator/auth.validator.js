
const {z} = require('zod');

/* ______________________

USER REGISTRATION VALIDATION SCHEMA

_________________________*/

const signUpSchema = z.object({
    userName: z
    .string({required_error: "Username is required"})
    .trim()
    .min(3, "Username must be at least 3 characters long")
    .max(20, "Username must be at most 20 characters long"),
    
    email: z
    .string({required_error: "Email is required"})
    .trim()
    .min(5, "Email must be at least 5 characters long")
    .max(50, "Email must be at most 50 characters long")
    .email("Invalid email address"),

    phone: z
    .string({required_error: "Phone number is required"})
    .trim()
    .min(10, "Phone number must be at least 10 characters long")
    .max(15, "Phone number must be at most 15 characters long"),

    password: z
    .string({required_error: "Password is required"})
    .trim()
    .min(6, "Password must be at least 6 characters long")
    .max(100, "Password must be at most 100 characters long"),
    
})

module.exports = { signUpSchema };