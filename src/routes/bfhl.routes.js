const express = require("express");
const router = express.Router();

const { bfhlHandler, healthCheck } = require('../controllers/bfhl.controllers');

router.get("/health", healthCheck);
router.post("/bfhl", bfhlHandler);

module.exports = router;
