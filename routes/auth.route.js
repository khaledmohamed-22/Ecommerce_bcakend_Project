const express = require("express");
const app = express();
const router = express.Router();
const multer = require("multer");
const authController = require("../controllers/authController");
const diskStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    console.log(file);
    cb(null, "uploads");
  },
  filename: function (req, file, cb) {
    const ext = file.mimetype.split("/")[1];
    console.log(ext);

    const fileName = `user-${Date.now()}.${ext}`;
    console.log(file);
    cb(null, fileName);
  },
});
const fileFilter = (req, file, cb) => {
  const imageType = file.mimetype.split("/")[0];
  if (imageType == "image") {
    return cb(null, true);
  } else {
    return cb("the file must be an image", false);
  }
};
const upload = multer({ storage: diskStorage, fileFilter: fileFilter });

router
  .route("/register")
  .post(upload.single("avatar"), authController.userRegister);
router.route("/login").post(authController.userlogin);

module.exports = router;
