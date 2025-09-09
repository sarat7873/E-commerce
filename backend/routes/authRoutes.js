
const express = require("express");
const { signup } = require("../controllers/authController");

const router = express.Router();

router.post("/Signup", signup);

module.exports = router;

