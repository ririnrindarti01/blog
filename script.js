function toggleContent(button) {
    const content = button.previousElementSibling;
    if (content.style.display === "block") {
        content.style.display = "none";
        button.innerText = "bacaselengkapnya"
    }else {
        content.style.display = "block";
        button.innerText = "tutup"
    }
}
function addComment(postId) {
    const input = 
    document.getElementById('comments' + postId);
    if (input.ariaValueMax.trim() !== "")
    {
        const li = document.createElement('li');
        li.textContent= input.value;
        commentList.appendChild(li);
        input.value="";
    }
}
function toggleDarkMode() {
    document.body.classList.toggle('dark');
}