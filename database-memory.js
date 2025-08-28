// Utilizando em banco de memoria
// import { randomUUID } from "node:crypto";

// export class DatabaseMemory {
//     #videos = new Map()
    
//     list(search){ 
//         return Array.from(this.#videos.entries())
//         .map((videoArray) => {
//             const id = videoArray[0];
//             const data = videoArray[1];

//             return{
//                 id,
//                 ...data,
//             }
//         })
//         .filter(video => {
//             if(search) {
//                 return video.title.includes(search)
//             }

//             return true;
//         })
//     }

//     create(video){
//         const videoId = randomUUID()

//         this.#videos.set(videoId, video)
//     }

//     update(id, video) {
//         this.#videos.set(id, video)
//     }

//     delete(id){
//         this.#videos.delete(id)
//     }
    
// }

// Utilizando em banco POSTGRESQL

import { randomUUID } from "node:crypto";
import { sql } from './db.js';

export class DatabasePostgres {
    async list(search) {
        let videos
        if(search){
            videos = await sql `SELECT * FROM videos WHERE title ILIKE "%${search}%"`
        } else {
            videos = await sql `SELECT * FROM videos`
        }
        
        return videos
    }

    async create(video){
        const videoId = randomUUID();
        const { title, description, duration } = video;

        await sql`INSERT INTO videos (id, title, description, duration) VALUES (${videoId}, ${title}, ${description}, ${duration})`

    }

    update(id, video){

    }

    delete(id) {

    }
}
