function init(){
    getFromLocalStorage();
    renderAllContent();
}

contentRef = document.getElementById('mainContent');

function renderAllContent() {
    contentRef.innerHTML = '';
    for (let index = 0; index < books.length; index++) {
        renderBook(index);
    }
}

function renderBook(index) {
    contentRef.innerHTML += templateBook(index);
}

function templateBook(index){
    let book = books[index];
    let likesBook = book.likes;

    return `
       <div class="book">
            <div class="bookTitles">
                <h2>${book.name}</h2>
            </div>

            <div class="informationSection">
                <div class="icon">
                    <img src="./img/book.png" alt="Book Icon">
                </div>

                <div class="priceAndLikes">
                    <p class="priceBook">${book.price} €</p>
                    <p class="styleLikesBook">
                    ${likesBook}
                    <button class="like-button" onclick="likeFunction(${index})">
                       <span class="herz-icon">${book.liked ? "&#10084" : "&#9825"}</span>
                    </button>
                    </p>
                </div>

                <table>
                    <tr><th>Autor</th><td>:</td><td>${book.author}</td></tr>
                    <tr><th>Likes</th><td>:</td><td>${book.likes}</td></tr>
                    <tr><th>Genre</th><td>:</td><td>${book.genre}</td></tr>
                    <tr><th>Erschienen</th><td>:</td><td>${book.publishedYear}</td></tr>
                </table>
            </div>

            ${renderCommentSection(index)}
        </div>
    `;
}

function renderCommentSection(index) {
    let book = books[index];
    let commentsHTML = '';

    for (let i = 0; i < book.comments.length; i++) {
        let contentComment = book.comments[i];
        commentsHTML += `<p>${contentComment.name}: ${contentComment.comment}</p>`;
    }

    return templateComments(index, commentsHTML);
}

function templateComments(index, commentsHTML){
    return `
        <div class="renderedCommentSection">
            <h3>Kommentare:</h3>
            ${commentsHTML}
        </div>
        <div class="addCommentSection">
            <div class="inputContainers">
                <input class="inputStyle" id="userID-${index}" type="text" placeholder="Nutzername">
                <input class="inputStyle" id="commentInput-${index}" type="text" placeholder="Schreibe dein Kommentar...">
            </div>
            <div>
                <button class="commentButton" onclick="sendComment(${index})">
                    <img class="comment-icon" src="./assets/icons/icons8-comment-50.png" alt="Comment Icon">
                </button>
            </div>
        </div>
    `;
}

