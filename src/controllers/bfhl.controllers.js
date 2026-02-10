const fibonacci = require("../utils/fibonacci");
const getPrimes = require("../utils/prime");
const lcm = require("../utils/lcm");
const hcf = require("../utils/hcf");
const aiResponse = require("../utils/ai");

const EMAIL = "vansh3947.beai23@chitkara.edu.in";


exports.healthCheck = (req, res) => {
  return res.status(200).json({
    is_success: true,
    official_email: EMAIL
  });
};


exports.bfhlHandler = async (req, res, next) => {
  try {
    
    if (!req.body || typeof req.body !== "object") {
      return res.status(400).json({
        is_success: false,
        official_email: EMAIL,
        error: "Request body must be a JSON object"
      });
    }

    const keys = Object.keys(req.body);

    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        official_email: EMAIL,
        error: "Request body must contain exactly one key"
      });
    }

    const key = keys[0];
    const value = req.body[key];
    let data;

    switch (key) {
      case "fibonacci":
        data = fibonacci(value);
        break;

      case "prime":
        data = getPrimes(value);
        break;

      case "lcm":
        data = lcm(value);
        break;

      case "hcf":
        data = hcf(value);
        break;

      case "AI":
        data = await aiResponse(value);
        break;

      default:
        return res.status(400).json({
          is_success: false,
          official_email: EMAIL,
          error: "Invalid key provided"
        });
    }

    return res.status(200).json({
      is_success: true,
      official_email: EMAIL,
      data
    });

  } catch (error) {
    error.status = 400;
    next(error);
  }
};
