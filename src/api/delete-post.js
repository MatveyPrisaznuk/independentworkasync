export const deletePost = async (id) => {
  const options = {
    method: "DELETE",
  };
  const res = await fetch(`http://localhost:3000/posts/${id}`, options);
  return res.json();
};