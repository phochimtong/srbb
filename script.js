/* typing text */

let message = 

`Cục cưng ơi vì cảm thấy có lỗi rất nhiều với em nên anh trằn trọc hong ngủ được, mong rằng sau khi đọc tâm tư này của anh em sẽ tha lỗi cho cuk kuc của em ạ:
anh biết là Châu lo lắng cho anh chớ hong có ý sấu, anh xin lỗi em vì đã không nói cho em biết mọi thứ từ đầu, anh xin nhỗi em nhìu nhìu nhắm nhuôn, yêu cục cưng 
nhứt trên đời luông 👉👈`;

let i = 0;

let textElement = document.getElementById("text");

function typing(){

if(i < message.length){

textElement.innerHTML += message[i];

i++;

let delay = 40 + Math.random()*80;

setTimeout(typing,delay);

}

}

typing();
document.addEventListener("click", () => {
  document.querySelector("audio").play();
});

/* Cơn mưa trái tim */

function createHeart(){

let heart = document.createElement("div");

heart.className = "heart";

heart.innerText = "❤️";

heart.style.left = Math.random()*100 + "vw";

heart.style.fontSize = (10 + Math.random()*25) + "px";

heart.style.animationDuration = (4 + Math.random()*3) + "s";

document.body.appendChild(heart);

setTimeout(function(){

heart.remove();

},7000);

}


setInterval(createHeart,150);
