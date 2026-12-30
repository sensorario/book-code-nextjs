import PostList from "@/src/components/PostList";

export default function Page() {
  return (
    <>
      <PostList
        posts={[
          {
            id: "1",
            title: "Hello world!!",
          },
          {
            id: "2",
            title: "Secondo articolo...",
          },
        ]}
      />
    </>
  );
}
