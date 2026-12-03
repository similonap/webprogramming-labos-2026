import type { Post } from "./types";

async function sleep(ms : number): Promise<undefined> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(undefined);
        }, ms);
    })
}

async function getPost(id: number): Promise<Post> {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

    await sleep(1000);

    if (!response.ok) throw new Error("Something went wrong fetching post " + id);

    return response.json();
}

async function main() {
    try {
        const ids : number[] = [1,2,3];
        for (const id of ids) {
            const post: Post = await getPost(id);
            console.log(post.title);
        }

        // const posts: Post[] = await Promise.all(ids.map(id => getPost(id)))


        // for (const post of posts) {
        //     console.log(post.title);
        // }
    } catch (error : any) {
        console.error("Er liep iets mis: " + error.message);
    }
}
main();


