

import axios from "axios";

export type Note = {
    id: string;
    title: string;
    content: string;
    categoryId: string;
    userId: string;
    createdAt: string;
    updatedAt: string;
};

export type NoteListResponse = {
    notes: Note[];
    total: number;
};

const NOTEHUB_TOKEN = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;
axios.defaults.baseURL = "https://notehub-public.goit.study/api";


const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const getNotes = async () => {
    await delay(2000)
    const res = await axios.get<NoteListResponse>(
        "/notes", {
        headers: {
            accept: "application/json",
            Authorization: `Bearer ${NOTEHUB_TOKEN}`,
        }
    }
    );
    return res.data;
};

