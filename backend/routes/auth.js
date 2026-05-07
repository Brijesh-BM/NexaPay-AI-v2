const router = require("express").Router();

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

/* PASSWORD VALIDATION */

function validatePassword(password) {

  const regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{12,}$/;

  return regex.test(password);
}

/* REGISTER */

router.post("/register", async (req, res) => {

  try {

    const {
      name,
      email,
      mobile,
      password,
    } = req.body;

    if (!validatePassword(password)) {

      return res.status(400).json({
        message:
          "Password must contain 12 characters, uppercase, lowercase, number and special character",
      });
    }

    const existingUser = await User.findOne({
      $or: [
        { email },
        { mobile },
      ],
    });

    if (existingUser) {

      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    /* OTP GENERATION */

    const otp =
      Math.floor(100000 + Math.random() * 900000).toString();

    console.log("OTP:", otp);

    const user = new User({
      name,
      email,
      mobile,
      password: hashedPassword,
      otp,
      verified: false,
    });

    await user.save();

    res.json({
      message: "OTP Sent",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });

  }

});

/* VERIFY OTP */

router.post("/verify-otp", async (req, res) => {

  try {

    const {
      mobile,
      otp,
    } = req.body;

    const user = await User.findOne({
      mobile,
    });

    if (!user) {

      return res.status(400).json({
        message: "User not found",
      });
    }

    if (user.otp !== otp) {

      return res.status(400).json({
        message: "Invalid OTP",
      });
    }

    user.verified = true;

    user.otp = "";

    await user.save();

    res.json({
      message: "Verification Successful",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });

  }

});

/* LOGIN */

router.post("/login", async (req, res) => {

  try {

    const {
      email,
      mobile,
      password,
    } = req.body;

    const user = await User.findOne({
      $or: [
        { email },
        { mobile },
      ],
    });

    if (!user) {

      return res.status(400).json({
        message: "User Not Found",
      });
    }

    const validPassword =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!validPassword) {

      return res.status(400).json({
        message: "Wrong Password",
      });
    }

    if (!user.verified) {

      return res.status(400).json({
        message: "Verify OTP First",
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET
    );

    res.json({
      token,
      user,
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });

  }

});

module.exports = router;