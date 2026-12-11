import path from 'path';
import fs from 'fs';
import matter from 'gray-matter';

export async function load() {
    const sector4 = await loadSector4();

    return { sector4: sector4 };
}

async function loadSector4(){
    const sector4Dir = path.resolve('content/sector4');
    // if the directory doesn't exist, return an empty array
    if (!fs.existsSync(sector4Dir)) {
        console.error('No Sector 4 directory found');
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
            };
        })
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

}
