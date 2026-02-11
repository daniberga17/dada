function goToSuccess(){
    window.location.href="success.html";
}

function moveNo(){
    const noBtn=document.getElementById("noBtn");
    const container=document.querySelector(".buttons");
    const maxX= container.offsetWidth - noBtn.offsetWidth;
    const maxY= container.offsetHeight - noBtn.offsetHeight;

    const randomX= Math.random() * maxX;
    const randomY= Math.random() * maxY;

    noBtn.style.left= randomX + "px";
    noBtn.style.top= randomY + "px";
}