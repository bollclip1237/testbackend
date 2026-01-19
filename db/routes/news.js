const router = require("express").Router();

module.exports = router;

router.get("/", async (req, res) => {
  const db = req.db;

  const sql = "select * from news";
  try {
    const result = await db.query(sql);
    res.json({
      success: true,
      data: result[0],
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
});

router.get("/:id", async (req, res) => {
  const id = req.params.id;
  const db = req.db;

  const sql = `select * from news where id = ${id}`;
  try {
    const result = await db.query(sql);
    if (result[0].length == 0) {
      res.json({
        success: false,
        message: "No Data",
      });
    } else {
      res.json({
        success: true,
        data: result[0],
      });
    }
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
});

router.post("/", async (req, res) => {
  const db = req.db;
  const { title, detail } = req.body;

  const sql = `insert into news values(null, '${title}', '${detail}', now())`;
  try {
    const result = await db.query(sql);
    if (result) {
      res.json({
        success: true,
      });
    } else {
      throw new Error("Save not OK");
    }
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
});

router.delete("/:id", async (req, res) => {
  const id = req.params.id;
  const db = req.db;

  const sql = `delete from news where id = ${id}`;
  try {
    const result = await db.query(sql);
    if (result.affectedRows > 0) {
      res.json({
        success: true,
      });
    } else {
      throw new Error("Delete not OK");
    }
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
});

router.put("/:id", async (req, res) => {
  const db = req.db;
  const id = req.params.id;
  const { title, detail } = req.body;

  const sql = `update news set title = '${title}', detail = '${detail}' where id = ${id}`;
  try {
    const result = await db.query(sql);
    if (result) {
      res.json({
        success: true,
      });
    } else {
      throw new Error("Update not OK");
    }
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
});
