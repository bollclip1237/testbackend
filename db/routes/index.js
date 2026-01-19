const router = require("express").Router();

module.exports = router;

router.get("/", (req, res) => {
  res.json({
    message: "Hi, there!!!",
  });
});

router.use("/news", require("./news"));
