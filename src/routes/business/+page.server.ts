import path from 'path';
import fs from 'fs';
import type { PageServerLoad } from './$types';
import matter from 'gray-matter';

export async function load() {
    const sector2 = await loadSector2();
    const sector3 = await loadSector3();
    const sector4 = await loadSector4();

    return { sector2: sector2, sector3: sector3, sector4: sector4 };
}



async function loadSector2(){
    const meetingMinutesDir = path.resolve('content/sector2');
    // if the directory doesn't exist, return an empty array
    if (!fs.existsSync(meetingMinutesDir)) {
        console.error('No Sector 2 directory found');
        return [];
    }
    const files = fs.readdirSync(meetingMinutesDir);

    // if files is empty, return an empty array
    if (!files.length) {
        return [];
    }
    return files
        .map((filename) => {
            const filePath = path.join(meetingMinutesDir, filename);
            const fileContent = fs.readFileSync(filePath, 'utf-8');
            const { data } = matter(fileContent);

            return {
                date: data.date,
                fileLink: data.fileLink,
            };
        })
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

}

async function loadSector3(){
    const meetingAgendasDir = path.resolve('content/sector3');
    // if the directory doesn't exist, return an empty array
    if (!fs.existsSync(meetingAgendasDir)) {
        console.error('No sector3 directory found');
        return [];
    }
    const files = fs.readdirSync(meetingAgendasDir);

    // if files is empty, return an empty array
    if (!files.length) {
        return [];
    }
    return files
        .map((filename) => {
            const filePath = path.join(meetingAgendasDir, filename);
            const fileContent = fs.readFileSync(filePath, 'utf-8');
            const { data } = matter(fileContent);

            return {
                date: data.date,
                fileLink: data.fileLink,
            };
        })
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

}

async function loadSector4(){
    const ceoReportsDir = path.resolve('content/sector4');
    // if the directory doesn't exist, return an empty array
    if (!fs.existsSync(ceoReportsDir)) {
        console.error('No sector4 directory found');
        return [];
    }
    const files = fs.readdirSync(ceoReportsDir);

    // if files is empty, return an empty array
    if (!files.length) {
        return [];
    }
    return files
        .map((filename) => {
            const filePath = path.join(ceoReportsDir, filename);
            const fileContent = fs.readFileSync(filePath, 'utf-8');
            const { data } = matter(fileContent);

            return {
                date: data.date,
                fileLink: data.fileLink,
                filePath: filePath,
                isCeo: true
            };
        })
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
