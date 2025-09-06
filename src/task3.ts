const COMMENTS_URL = "https://jsonplaceholder.typicode.com/comments";

interface Comment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

const getData = <T>(url: string): Promise<T> =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  });

getData<Comment[]>(COMMENTS_URL).then((data) => {
  data.forEach((comment) =>
    console.log([`ID: ${comment.id}`, `Email: ${comment.email}`].join(","))
  );
});
