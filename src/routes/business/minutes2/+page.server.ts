import path from 'path';
import fs from 'fs';
import matter from 'gray-matter';

export async function load() {
    const sector3 = await loadSector3();

    return { sector3: sector3 };
}

async function loadSector3(){
    const sector3Dir = path.resolve('content/sector3');
    // if the directory doesn't exist, return an empty array
    if (!fs.existsSync(sector3Dir)) {
        console.error('No Sector 3 directory found');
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
