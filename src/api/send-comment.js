export const sendComment = async (postId, commentText) => {
  const options = {
    method: "POST",
    body: JSON.stringify({ text: commentText }),
    headers: {
      "Content-Type": "application/json; charset=UTF-8",
    },
  };
  const res = await fetch(`http://localhost:3000/posts/${postId}/comments`, options);
  return res.json();
};