import path from 'path';
import fs from 'fs';
import matter from 'gray-matter';

export async function load() {
    const sector6 = await loadSector6();

    return { sector6: sector6 };
}

async function loadSector6(){
    const sector6Dir = path.resolve('content/sector6');
    // if the directory doesn't exist, return an empty array
    if (!fs.existsSync(sector2Dir)) {
        console.error('No Sector 6 directory found');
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
            };
        })
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

}
