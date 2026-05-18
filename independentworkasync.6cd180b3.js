let t=async()=>(await fetch("http://localhost:3000/posts")).json(),e=async(t,e)=>{let u={method:"PATCH",body:JSON.stringify(e),headers:{"Content-Type":"application/json; charset=UTF-8"}};return(await fetch(`http://localhost:3000/posts/${t}`,u)).json()},u=async t=>(await fetch(`http://localhost:3000/posts/${t}`,{method:"DELETE"})).json(),n=async t=>{let e={method:"POST",body:JSON.stringify(t),headers:{"Content-Type":"application/json; charset=UTF-8"}};return(await fetch("http://localhost:3000/posts",e)).json()},a=document.querySelector('[id="createPostForm"]'),s=document.querySelector('[id="postsContainer"]'),o=null;function l(t){s.innerHTML=t.map(({id:t,title:e,content:u})=>`<div class="post" id="${t}">
    <h2 class="post-title">${e}</h2>
    <p class="post-text">${u}</p>
    <div class="buttons">
    <button class="btn-change" data-action="edit">\u{420}\u{435}\u{434}\u{430}\u{433}\u{443}\u{432}\u{430}\u{442}\u{438}</button>
    <button class="btn-delete" data-action="delete">\u{412}\u{438}\u{434}\u{430}\u{43B}\u{438}\u{442}\u{438}</button>
    </div>
    <div class="commentsContainer" data-id="">
        <h3>\u{41A}\u{43E}\u{43C}\u{435}\u{43D}\u{442}\u{430}\u{440}\u{456}:</h3>
        <ul class="comments">
            <li class="comments-item"></li>
        </ul>
        <form class="createCommentForm">
            <input type="text" class="commentInput" placeholder="\u{41D}\u{43E}\u{432}\u{438}\u{439} \u{43A}\u{43E}\u{43C}\u{435}\u{43D}\u{442}\u{430}\u{440}" required>
            <button type="submit">\u{414}\u{43E}\u{434}\u{430}\u{442}\u{438} \u{43A}\u{43E}\u{43C}\u{435}\u{43D}\u{442}\u{430}\u{440}</button>
        </form>
    </div>
</div>`).join("")}(async function(){l(await t())})(),a.addEventListener("submit",async u=>{u.preventDefault();let s=u.currentTarget.elements,i={title:s.titleInput.value,content:s.contentInput.value};o?(await e(o,i),o=null):await n(i),l(await t()),a.reset()}),s.addEventListener("click",async n=>{let s=n.target.dataset.action;if(!s)return;let i=n.target.closest(".post").id;if("delete"===s&&(await u(i),l(await t())),"edit"===s){let t=await e(i);a.elements.titleInput.value=t.title,a.elements.contentInput.value=t.content,o=i}}),s.addEventListener("submit",async t=>{t.preventDefault();let e=t.target;e.closest(".post").id,e.querySelector(".commentInput").value});
//# sourceMappingURL=independentworkasync.6cd180b3.js.map
