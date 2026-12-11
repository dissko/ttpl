import path from 'path';
import fs from 'fs';
import type { PageServerLoad } from './$types';
import matter from 'gray-matter';

export async function load() {
    const sector2 = await loadSector2();
    const sector3 = await loadSector3();
    const sector4 = await loadSector4();
    const sector5 = await loadSector5();
    const sector6 = await loadSector6();

    return { sector2: sector2, sector3: sector3, sector4: sector4 };
}



async function loadSector2(){
    const sector2Dir = path.resolve('content/sector2');
    // if the directory doesn't exist, return an empty array
    if (!fs.existsSync(sector2Dir)) {
        console.error('No Sector 2 directory found');
        return [];
    }
    const files = fs.readdirSync(sector2Dir);

    // if files is empty, return an empty array
    if (!files.length) {
        return [];
    }
    return files
        .map((filename) => {
            const filePath = path.join(sector2Dir, filename);
            const fileContent = fs.readFileSync(filePath, 'utf-8');
            const { data } = matter(fileContent);

            return {
                date: data.date,
                fileLink: data.fileLink,
                
                title: data.title,
                
                description: data.description,
                image: data.image,
                link: data.link,
            };
        })
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

}

async function loadSector3(){
    const sector3Dir = path.resolve('content/sector3');
    // if the directory doesn't exist, return an empty array
    if (!fs.existsSync(sector3Dir)) {
        console.error('No sector3 directory found');
        return [];
    }
    const files = fs.readdirSync(sector3Dir);

    // if files is empty, return an empty array
    if (!files.length) {
        return [];
    }
    return files
        .map((filename) => {
            const filePath = path.join(sector3Dir, filename);
            const fileContent = fs.readFileSync(filePath, 'utf-8');
            const { data } = matter(fileContent);

            return {
                date: data.date,
                fileLink: data.fileLink,
                
                title: data.title,
                
                description: data.description,
                image: data.image,
                link: data.link,
            };
        })
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

}

async function loadSector4(){
    const sector4Dir = path.resolve('content/sector4');
    // if the directory doesn't exist, return an empty array
    if (!fs.existsSync(sector4Dir)) {
        console.error('No sector4 directory found');
        return [];
    }
    const files = fs.readdirSync(sector4Dir);

    // if files is empty, return an empty array
    if (!files.length) {
        return [];
    }
    return files
        .map((filename) => {
            const filePath = path.join(sector4Dir, filename);
            const fileContent = fs.readFileSync(filePath, 'utf-8');
            const { data } = matter(fileContent);

            return {
                date: data.date,
                fileLink: data.fileLink,
                
                title: data.title,
                
                description: data.description,
                image: data.image,
                link: data.link,
                
                filePath: filePath,
                is4: true
            };
        })
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
async function loadSector5(){
    const sector5Dir = path.resolve('content/sector5');
    // if the directory doesn't exist, return an empty array
    if (!fs.existsSync(sector5Dir)) {
        console.error('No sector5 directory found');
        return [];
    }
    const files = fs.readdirSync(sector5Dir);

    // if files is empty, return an empty array
    if (!files.length) {
        return [];
    }
    return files
        .map((filename) => {
            const filePath = path.join(sector5Dir, filename);
            const fileContent = fs.readFileSync(filePath, 'utf-8');
            const { data } = matter(fileContent);

            return {
                date: data.date,
                fileLink: data.fileLink,
                
                title: data.title,
                
                description: data.description,
                image: data.image,
                link: data.link,
                
                filePath: filePath,
                is4: true
            };
        })
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
async function loadSector6(){
    const sector6Dir = path.resolve('content/sector6');
    // if the directory doesn't exist, return an empty array
    if (!fs.existsSync(sector6Dir)) {
        console.error('No sector6 directory found');
        return [];
    }
    const files = fs.readdirSync(sector6Dir);

    // if files is empty, return an empty array
    if (!files.length) {
        return [];
    }
    return files
        .map((filename) => {
            const filePath = path.join(sector6Dir, filename);
            const fileContent = fs.readFileSync(filePath, 'utf-8');
            const { data } = matter(fileContent);

            return {
                date: data.date,
                fileLink: data.fileLink,
                
                title: data.title,
                
                description: data.description,
                image: data.image,
                link: data.link,
                
                filePath: filePath,
                is4: true
            };
        })
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
