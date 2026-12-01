import path from 'path';
import fs from 'fs';
import matter from 'gray-matter';

export async function load() {
    const cam = await loadCam();

    return { cam: cam };
}


async function loadCam() {
    const camDir = path.resolve('content/cam');
    // if the directory doesn't exist, return an empty array
    if (!fs.existsSync(camDir)) {
        console.error('No Events directory found');
        return [];
    }
    const files = fs.readdirSync(camDir);

    // if files is empty, return an empty array
    if (!files.length) {
        return [];
    }
    return files
        .map((filename) => {
            const filePath = path.join(camDir, filename);
            const fileContent = fs.readFileSync(filePath, 'utf-8');
            const { data } = matter(fileContent);

            return {
                title: data.title,
                description: data.description,
                date: data.date,
                link: data.link,
                buttonText: data.buttonText,
                image: data.image,
            };
        })
        // order by date
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

}
