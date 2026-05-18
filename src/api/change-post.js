export const changePost = async (id, postToUpdate) => {
  const options = {
    method: "PATCH",
    body: JSON.stringify(postToUpdate),
    headers: {
      "Content-Type": "application/json; charset=UTF-8",
    },
  };

  const res = await fetch(`http://localhost:3000/posts/${id}`, options);
  return res.json();
};