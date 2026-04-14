import { create } from "zustand";

type Post = {
    id: number
    title: string
    body: string
}

interface PostsStoreInterface {
    posts: Post[],
    getPosts: () => void,
    clearStore: () => void
}

export const usePostStore = create<PostsStoreInterface>((set) => ({
    posts: [],
    getPosts: async () => {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts")
        const data: Post[] = await res.json()
        console.log(data)
        set(({ posts: data }))
    },
    clearStore: () => {
        set({ posts: [] }) 
    }
}))