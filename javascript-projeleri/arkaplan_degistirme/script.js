

const container = document.querySelector(".container");
const butonKirmizi = document.getElementById("btn-red");
const butonMavi = document.getElementById("btn-blue");
const butonSiyah = document.getElementById("btn-black");

butonKirmizi.addEventListener("click", () => {

    document.body.style.backgroundColor="red";
    localStorage.setItem("bg", "red");
  
});

butonMavi.addEventListener("click", () => {

    document.body.style.backgroundColor="blue";
    localStorage.setItem("bg", "blue");
});

butonSiyah.addEventListener("click", () => {

    document.body.style.backgroundColor="black";
    localStorage.setItem("bg", "black");
});

function localStorageBackground(){
    if (localStorage.getItem("bg") != ""){
        document.body.style.backgroundColor = localStorage.getItem("bg");
    }
    else {
        return true;
    }
}

localStorageBackground();