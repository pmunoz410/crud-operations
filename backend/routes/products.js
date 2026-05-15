const express = require('express');
const router = express.Router();

const db = require('../db');

/* GET ALL PRODUCTS */
router.get('/', (req, res) => {
    const sql = 'SELECT * FROM products';

    db.query(sql, (err, result) => {
        if(err){
            return res.status(500).json(err);
        }
        res.json(result);
    });
});

/* CREATE PRODUCT */
router.post('/', (req, res) => {
    const { nombre, precio, stock, categoria, estado, descripcion } = req.body;

    const sql = `INSERT INTO products (nombre, precio, stock, categoria, estado, descripcion) VALUES (?, ?, ?, ?, ?, ?)`;

    db.query(
        sql,
        [nombre, precio, stock, categoria, estado, descripcion],
        (err, result) => {
            if(err){
                return res.status(500).json(err);
            }
            res.status(201).json({
                message: 'Producto registrado'
            });
        }
    );
});

/* UPDATE PRODUCT */
router.put('/:id', (req, res) => {
    const { id } = req.params;

    const { nombre, precio, stock, categoria, estado, descripcion } = req.body;

    const sql = `UPDATE products SET nombre = ?, precio = ?, stock = ?, categoria = ?, estado = ?, descripcion = ? WHERE id = ?`;

    db.query(
        sql,
        [nombre, precio, stock, categoria, estado, descripcion, id],
        (err, result) => {
            if(err){
                return res.status(500).json(err);
            }
            res.json({
                message: 'Producto actualizado'
            });
        }
    );
});

/* DELETE PRODUCT */
router.delete('/:id', (req, res) => {
    const { id } = req.params;

    const sql = 'DELETE FROM products WHERE id = ?';

    db.query(sql, [id], (err, result) => {
        if(err){
            return res.status(500).json(err);
        }
        res.json({
            message: 'Producto eliminado'
        });
    });
});

module.exports = router;