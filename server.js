// Criando servidor apenas com nodeJS
// import { createServer } from 'node:http';

// const server = createServer((request, response) => {
//     response.write('oiii')

//     return response.end();
// });

// server.listen(3333)

// Criando servidor com Fastify

import { fastify } from 'fastify';
// import { DatabaseMemory } from './database-memory.js';
import { DatabasePostgres } from './database-postgres.js';

const server = fastify();

// const database = new DatabaseMemory()
const database = new DatabasePostgres()

// Request Body

// POST http://localhost:3333/videos
server.post('/videos', async(request, reply) => {
    
    const { title, description, duration } = request.body

    await database.create({
        // title: title,
        // description: description,
        // duration: duration,
        
        // Quando o a chave do objeto é igual ao nome do valor, podemos usar short sintaxe
        title,
        description,
        duration,
    })

    //console.log(database.list())

    return reply.status(201).send()
})

// GET http://localhost:3333/videos
server.get('/videos', async(request) => {
    const search = request.query.search;;

    const videos = await database.list(search)

    return videos
})

// PUT http://localhost:3333/videos
server.put('/videos/:id', async(request, reply) => {
    const videoId = request.params.id;
    const { title, description, duration } = request.body;

    await database.update(videoId, {
        title,
        description,
        duration,
    })

    return reply.status(204).send()
})

// DELETE http://localhost:3333/videos
server.delete('/videos/:id', async(request, reply) => {
    const videoId = request.params.id

    await database.delete(videoId)

    return reply.status(204).send()
})

server.listen({
    // port: 3333,
    host: '0,0,0,0',
    port: process.env.PORT ?? 3333,
});





