
export default async function projects() {
    const response = await fetch("https://api.github.com/users/akasintech/starred", {
        headers: {
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_GITHUB_TOKEN}`,
        },
    });

    const data = await response.json();
    return data;
}