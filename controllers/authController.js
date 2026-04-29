const user = require("../models/UserModel");
const httpTextMessages=require('../utils/httpTextMessages')
const generaTetoken = require("../utils/genrateToken");
const userRegister = async (req, res) => {
  const { firstName, lastName, Email, password, role } = req.body;

  const oldUser = await user.findOne({ Email: Email });

  if (oldUser) {
    res.json({ status: httpTextMessages.FAIL, message: "the user already exsist" });
  } else {
    const token = generaTetoken({
      foo: "bar",
      iat: Math.floor(Date.now() / 1000) - 30,
    });

    const newUser = new user({
      firstName: firstName,
      lastName: lastName,
      Email: Email,
      password: password,
      role: role,
      token: token,
      avatar: req.file.filename,
    });

    newUser.save().then(() => {
      res.json({ status: httpTextMessages.SUCCESS, newUser });
    });
  }
};

//LOGIN
const userlogin = async (req, res) => {
  const { Email, password } = req.body;
  const existingUser = await user.findOne({ Email: Email });
  const userpasswor = await user.findOne({ password: password });

  //if user enter empty dataor invalid data
  if (!existingUser && !userpasswor) {
    res.json({ status: httpTextMessages.ERROR, message: "Enter valid data" });
  }

  if (existingUser && userpasswor) {
    const token = generaTetoken({
      id: existingUser._id,
      firstName: existingUser.firstName,
      email: existingUser.Email,
      role: existingUser.role,
    });

    res.json({
      status: httpTextMessages.SUCCESS,
      message: "logged in successfully",
      token: token,
    });
  }
  if (!existingUser) {
    res.json({ status: httpTextMessages.FAIL, message: "Fiald to login Email is not exsist" });
  }
};

module.exports = {
  userRegister,
  userlogin,
};
