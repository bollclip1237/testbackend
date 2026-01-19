const router = require("express").Router();

// 1. GET: อ่านทั้งหมด
router.get("/", async (req, res) => {
  const db = req.db;
  const sql = "SELECT * FROM personals";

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

// 2. GET by ID: อ่านตามรหัส
router.get("/:id", async (req, res) => {
  const db = req.db;
  const id = req.params.id;
  const sql = `SELECT * FROM personals WHERE personal_id = ${id}`;

  try {
    const result = await db.query(sql);
    if (result[0].length === 0) {
      res.json({
        success: false,
        message: "No Data",
      });
    } else {
      res.json({
        success: true,
        data: result[0][0],
      });
    }
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
});

// 3. POST: เพิ่มข้อมูล (ใส่ ID เอง)
router.post("/", async (req, res) => {
  const db = req.db;
  const { personal_id, name, email, phone } = req.body;

  if (!personal_id || !name) {
    return res.json({ 
        success: false, 
        message: "Please provide personal_id and name" 
    });
  }

  // ใช้ Template Literal
  const sql = `INSERT INTO personals VALUES(${personal_id}, '${name}', '${email}', '${phone}')`;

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
    // ดักจับ error id ซ้ำ
    if (error.code === 'ER_DUP_ENTRY') {
        return res.json({ success: false, message: "Personal ID already exists" });
    }
    res.json({
      success: false,
      message: error.message,
    });
  }
});

// 4. PUT: แก้ไขข้อมูล
router.put("/:id", async (req, res) => {
  const db = req.db;
  const id = req.params.id; // รับค่า id จาก URL
  const { name, email, phone } = req.body; // รับค่าใหม่จาก Body

  const sql = `UPDATE personals SET name = '${name}', email = '${email}', phone = '${phone}' WHERE personal_id = ${id}`;

  try {
    const result = await db.query(sql);
    if (result[0].affectedRows > 0) { // ตรวจสอบว่ามีแถวที่ถูกแก้ไขจริงไหม
      res.json({
        success: true,
      });
    } else {
      res.json({
        success: false,
        message: "Update failed or No changes made",
      });
    }
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
});

// 5. DELETE: ลบข้อมูล
router.delete("/:id", async (req, res) => {
  const db = req.db;
  const id = req.params.id;
  const sql = `DELETE FROM personals WHERE personal_id = ${id}`;

  try {
    const result = await db.query(sql);
    if (result[0].affectedRows > 0) {
      res.json({
        success: true,
      });
    } else {
      res.json({
        success: false,
        message: "Delete failed (ID might not exist)",
      });
    }
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;