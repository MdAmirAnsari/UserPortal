const express = require("express");
const router =express.Router();
const authControllers = require("../controllers/auth.controller.js")
const { signUpSchema } = require("../validator/auth.validator.js");
const validate = require("../middlewheres/validate.middlewhere.js");
// router.get("/",(req,res) => {
//     res.status(200).send("hey amir ")
// })

router.route("/").get(authControllers.home);
router.route("/register").post( 
    validate(signUpSchema),
    authControllers.register);
router.route("/login").post(authControllers.login);


module.exports =router; 