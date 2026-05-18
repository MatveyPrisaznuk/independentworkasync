export const sendPost = async (postsData) => {
  const options = {
    method: "POST",
    body: JSON.stringify(postsData),
    headers: {
      "Content-Type": "application/json; charset=UTF-8",
    },
  };
  const res = await fetch("http://localhost:3000/posts", options);
  return res.json();
};