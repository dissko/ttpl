import path from 'path';
import fs from 'fs';
import matter from 'gray-matter';

export async function load() {
    const sector5 = await loadSector5();

    return { sector5: sector5 };
}

async function loadSector5(){
    const sector5Dir = path.resolve('content/sector5');
    // if the directory doesn't exist, return an empty array
    if (!fs.existsSync(sector5Dir)) {
        console.error('No Sector 5 directory found');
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
            };
        })
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

}
