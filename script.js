let a = document.querySelector(".dark");
let b = "light";

let main = document.querySelector(".main");
let header = document.querySelector(".header");
let uu  = document.querySelector(".uu");
let u  = document.querySelector(".u");

let image = document.querySelectorAll(".ii");
let fo = document.querySelectorAll(".fo");
let snn = document.querySelector(".sn");
let copy = document.querySelector(".copy");

a.addEventListener("click", () => {
    if (b === "light") {
        b = "dark";

        main.classList.add("m");
        header.classList.add("h");
        uu.classList.add("uuu");
        u.classList.add("uuu");

        fo.forEach(e => e.classList.add("foo"));
        image.forEach(img => img.classList.add("i"));
        snn.classList.add("snn");
        copy.classList.add("copyy")
    } 
    else {
        b = "light";

        main.classList.remove("m");
        header.classList.remove("h");
        uu.classList.remove("uuu");
        u.classList.remove("uuu");

        fo.forEach(e => e.classList.remove("foo"));
        image.forEach(img => img.classList.remove("i"));
        snn.classList.remove("snn");
        copy.classList.remove("copyy")
    }

    console.log(b);
});

document.querySelector(".dark").addEventListener("click", () => {
    document.body.classList.toggle("dark");
});


let name = prompt("Your Name..");
alert(`Welcome ${name}. Thanks for coming on this website.`);