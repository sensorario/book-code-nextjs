const posts = [
  { slug: "viva-react", title: "Viva React", category: "react" },
  { slug: "javascript-vs-typescript", title: "JavaScript vs TypeScript", category: "typescript" },
];

export async function getPosts({ category }: { category: string | null }) {
  return category ? posts.filter((p) => p.category === category) : posts;
}

export async function getPostBySlug(slug: string) {
  return posts.find((p) => p.slug === slug) ?? null;
}

export async function authenticate(username: string, password: string) {
  return username === "maria" && password === "password-di-prova" ? "token-di-prova" : null;
}
