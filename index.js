require('dotenv').config({ silent: true });

const { sequelize } = require('./models');
const { Post, Author } = require('./models');
const express = require('express');
const db = require('./models');

// Conexión a la BD
db.sequelize.authenticate()
  .then(() => console.log('🔗 Conectado a la base de datos'))
  .catch(err => console.error('No se pudo conectar a la BD:', err));

const app = express();

app.use(express.json());

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});


//Ruta home
app.get('/', (req, res) => {
    res.json({ message: 'Bienvenido a la API de Blog Posts' })
})

//Ruta oara obtener los posts
app.get('/api/posts', async (req, res) => {
    try {
        const posts = await db.Post.findAll();
        res.json(posts);
    } catch (error) {
        console.error('Error al obtener posts:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

// //Crear unn autor
// app.post('/api/authors', async (req, res) => {
//     const { name } = req.body;
//     const { Author } = require('./models');
//     if (!name) {
//         return res.status(400).json({ error: 'El nombre es requerido' })
//     }
//     try {
//         const author = await Author.create({ name });
//         res.status(201).json(author)
//     } catch (error) {
//         res.status(400).json({ error: 'No se pudo crear al autor' });
//     }
// })

// //Obtener todos los autores
// app.get('/api/authors', async (req, res) => {
//     try {
//         const { Author } = require('./models');
//         const authors = await Author.findAll();
//         res.json(authors)
//     } catch (error) {
//         res.status(400).json({ error: 'No se pudieron obtener los autores' })
//     }
// })

// app.post('/api/posts', async (req,res) => {
//     const { title, content, AuthorId } = req.body;
//     const { Post } = require('./models')

//     if (!title || !content || !AuthorId) {
//         return res.status(400).json({error: 'Faltan campos: Titulo, content y AuthorId'
//         });
//     }
//     try {
//         const post = await Post.create({title, content, AuthorId})
//         res.status(201).json(post);
//     } catch {
//         console.error('Error al crear post:', error);
//         res.status(500).json({ error: 'No se pudo crear el post' });
//     }
// });

// app.delete('/api/posts/:id', async (req, res) => {
//     const { id } = req.body;
//     const { Post } = require('./models');

//     try {
//         const post = await Post.findByPk(id); // Busca el post por pk
//         if (!post) {
//             return res.status(404).json({ error: 'Post no encontrado' });
//         }

//         await post.destroy();
//         res.status(204).json({ message: 'Post eliminado correctamente' });
//     } catch(error) {
//       console.error('Error al eliminar post:', error);
//       res.status(500).json({ error: 'Error interno del servidor' });
//     }
// });