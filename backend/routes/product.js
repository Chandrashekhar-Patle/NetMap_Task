const express = require("express");
const router = express.Router();
const db = require("../db");


router.post("/", (req, res) => {
  const { ProductName, CategoryId, Price } = req.body;
  db.query(
    "INSERT INTO Product (ProductName, CategoryId, Price) VALUES (?, ?, ?)",
    [ProductName, CategoryId, Price],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("Product Created");
    }
  );
});


router.get("/", (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const pageSize = parseInt(req.query.pageSize) || 10;
  const offset = (page - 1) * pageSize;

  const dataQuery = `
    SELECT 
      p.ProductId AS productId,
      p.ProductName AS productName,
      p.CategoryId AS categoryId,
      c.CategoryName AS categoryName
    FROM Product p
    JOIN Category c ON p.CategoryId = c.CategoryId
    LIMIT ? OFFSET ?
  `;

  const countQuery = `SELECT COUNT(*) AS totalCount FROM Product`;

  db.query(countQuery, (err, countResult) => {
    if (err) return res.status(500).send(err);

    db.query(dataQuery, [pageSize, offset], (err, dataResult) => {
      if (err) return res.status(500).send(err);

      res.json({
        products: dataResult,
        totalCount: countResult[0].totalCount
      });
    });
  });
});


router.put("/:id", (req, res) => {
  const { ProductName, CategoryId, Price } = req.body;
  db.query(
    "UPDATE Product SET ProductName=?, CategoryId=?, Price=? WHERE ProductId=?",
    [ProductName, CategoryId, Price, req.params.id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("Product Updated");
    }
  );
});


router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM Product WHERE ProductId=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("Product Deleted");
    }
  );
});

module.exports = router;