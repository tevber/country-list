export default async function Page() {
  let data = await fetch(
    "https://restcountries.com/v3.1/independent?status=true"
  );
  let posts = await data.json();
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
