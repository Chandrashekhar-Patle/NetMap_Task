const express = require("express");
const router = express.Router();
const db = require("../db");


router.post("/", (req, res) => {
  const { CategoryName } = req.body;
  db.query(
    "INSERT INTO Category (CategoryName) VALUES (?)",
    [CategoryName],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.send("Category Created");
    }
  );
});


router.get("/", (req, res) => {
  db.query("SELECT * FROM Category", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});


router.put("/:id", (req, res) => {
  const { CategoryName } = req.body;
  db.query(
    "UPDATE Category SET CategoryName=? WHERE CategoryId=?",
    [CategoryName, req.params.id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("Category Updated");
    }
  );
});


router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM Category WHERE CategoryId=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("Category Deleted");
    }
  );
});

module.exports = router;