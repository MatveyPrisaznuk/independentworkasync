import { getPost } from "./api/get-post";
import { changePost } from "./api/change-post";
import { deletePost } from "./api/delete-post";
import { sendPost } from "./api/send-post";
import { sendComment } from "./api/send-comment";


const form = document.querySelector('[id="createPostForm"]');
const boxElements = document.querySelector('[id="postsContainer"]');
let editingId = null;

function createPosts(array) {
  const item = array
    .map(({ id, title, content }) => {
      return `<div class="post" id="${id}">
    <h2 class="post-title">${title}</h2>
    <p class="post-text">${content}</p>
    <div class="buttons">
    <button class="btn-change" data-action="edit">Редагувати</button>
    <button class="btn-delete" data-action="delete">Видалити</button>
    </div>
    <div class="commentsContainer" data-id="">
        <h3>Коментарі:</h3>
        <ul class="comments">
            <li class="comments-item"></li>
        </ul>
        <form class="createCommentForm">
            <input type="text" class="commentInput" placeholder="Новий коментар" required>
            <button type="submit">Додати коментар</button>
        </form>
    </div>
</div>`;
    })
    .join("");
  boxElements.innerHTML = item;
}

async function init() {
  const res = await getPost();
  createPosts(res);
}
init();

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const elements = event.currentTarget.elements;


  const postsData = {
    title: elements.titleInput.value,
    content: elements.contentInput.value,
  };

  if (editingId) {
    await changePost(editingId, postsData);
    editingId = null;
  } else {
    await sendPost(postsData);
  }


  const res = await getPost();
  createPosts(res);
  form.reset();
});

boxElements.addEventListener("click", async (event) => {
  const action = event.target.dataset.action;

  if (!action) {
    return;
  }
  const postId = event.target.closest(".post");
  const id = postId.id;
  

  if (action === "delete") {
    await deletePost(id);
    const res = await getPost();
    createPosts(res);
  }

  if (action === "edit") {
    const post = await changePost(id);
    form.elements.titleInput.value = post.title;
    form.elements.contentInput.value = post.content;

    editingId = id;
  }
});

boxElements.addEventListener("submit", async (event) => {
  event.preventDefault();
  const commentForm = event.target;
  const postElement = commentForm.closest(".post");
  const postId = postElement.id;
  const commentInput = commentForm.querySelector(".commentInput").value;

});