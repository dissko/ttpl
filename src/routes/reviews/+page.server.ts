import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { Resource } from '$lib';

export async function load() {
    const resources = await loadReviews();
    return {
        resources
    };
}
async function loadReviews() {
    const resourceDir = path.resolve('content/reviews');
    if (!fs.existsSync(resourceDir)) {
        console.error('No reviews found');
        return [];
    }
    const files = fs.readdirSync(resourceDir);
    if (!files.length) {
        console.error('No reviews found');
        return [];
    }
    return files.map((file) => {
        const filePath = path.resolve(resourceDir, file);
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        const { data } = matter(fileContent);
        return data as Resource;
    });
}
