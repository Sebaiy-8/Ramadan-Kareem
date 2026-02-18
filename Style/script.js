// تايبينج رمضان كريم مستمر وأبطأ
const text = "Ramadan Kareem";
const typingElement = document.getElementById("typingText");
let index = 0;

function typeWriter() {
    if (index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;
        setTimeout(typeWriter, 200);
    } else {
        index = 0;
        setTimeout(() => {
            typingElement.textContent = "";
            typeWriter();
        }, 1000);
    }
}

typeWriter();
