const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());


const db = mysql.createConnection({
host: 'localhost',
user: 'root',       
password: 'paola21',       
database: 'cochos' 
});

db.connect(err => {
if(err) return console.error('Error conectando a MySQL:', err);
console.log('Conectado a MySQL');
});


app.get('/productos', (req, res) => {
db.query('SELECT * FROM productos', (err, results) => {
if(err) return res.status(500).json({ error: err });
res.json(results);
});
});


app.post('/productos', (req, res) => {
const { nombre, descripcion, precio, categoria, imagen_url } = req.body;
db.query(
'INSERT INTO productos (nombre, descripcion, precio, categoria, imagen_url) VALUES (?, ?, ?, ?, ?)',
[nombre, descripcion, precio, categoria, imagen_url],
(err, result) => {
if(err) return res.status(500).json({ error: err });
res.json({ mensaje: 'Producto creado', id: result.insertId });
}
);
});


app.delete('/productos/:id', (req, res) => {
const id = req.params.id;
db.query('DELETE FROM productos WHERE id = ?', [id], (err, result) => {
if(err) return res.status(500).json({ error: err });
res.json({ mensaje: 'Producto eliminado', id });
});
});


app.listen(3000, () => {
console.log('Servidor corriendo en [http://localhost:3000](http://localhost:3000)');
});
