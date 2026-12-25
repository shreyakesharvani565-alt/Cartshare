let d1 = document.querySelector("div");
let img = document.createElement("img");
img.setAttribute("src", "https://images.unsplash.com/photo-1789380146747-2531d7c17937?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2fHx8ZW58MHx8fHx8");
img.classList.add("placeSelecholder");
d1.appendChild(img);
let li = document.querytSelector("ul li-nth-Child(2n)");
li.forEach(function (li){
li.classList.add("highlight")
});
console.log(li);

let inp = document.querySelector("input");
inp.addEventListener("input",function(detail){
    if(detail.data!==null)
    console.log(detail.data);
});
let sel= document.querySelector("select");
let h3 = document.querySelector("#device");
sel.addEventListener("change",function(det){
    device.textContent = `${det.target.value} device selected`;

// });
let h1 = document.querySelector("h1");
window.addEventListener("keydown",function(dets){
if(dets.key===" "){
    h1.textContent= "spc";

}
else{
    h1.textContent = dets.key;
}
// console.log(dets);
SECONDAPP
// });
let btn = document.querySelector("#btn");
let inp = document.querySelector("#inp");

btn.addEventListener("click",function(){
    inp.click();

});
inp.addEventLis//fourthapp.html

btn.textContsent = dets.target.files[0].name;
});

THIRDAPP
let form= document.querySelector("form");
let main= document.querySelector("#main");

let inp = document.querySelectorAll("input");
let main= document.querySelector("#main");
let frm= document.querySelector("form");
frm.addEventListener("submit",function(dets){
    dets.preventDefault();
    let card= document.createElement("div");
    card.classList.add("card");
    let profile =document.createElement("div");
    profile.classList.add("profile");
    let img= document.createElement("img");
    img.setAttribute("src",inp[0].value);
    let h3 = document.createElement("h3");
    h3.textContent = inp[1].value;
    let h5 = document.createElement("h5");
        h5.textContent = inp[2].value;
    let p = document.createElement("p");
        p.textContent = inp[3].value;
        profile.appendChild(img);
        card.appendChild(profile);
        card.appendChild(h3);
  card.appendChild(h5);
  card.appendChild(p);
  main.appendChild(card);

   inp.forEach(function(inputs){
    if(inputs.type!=="submit"){
    inputs.value = "";}
   }) ;

});
let main = document.querySelector("#main");
main.addEventListener("mouseover",function(){
main.style.backgroundColor=  "pink";

});
main.addEventListener("mouseout",function(){
    main.style.backgroundColor="brown";
});

window.addEventListener("mousemove",function(dets){
  // dets.style.left = dets.clientX + "px";
    main.style.top = dets.clientY + "px";
    main.style.left = dets.clientX + "px";
  
    
});

let inp = document.querySelector("input")
let span = document.querySelector("span")
inp.addEventListener("input" ,function(){
let counter  = 20-inp.value.length;
span.textContent = counter;
if(counter<0){span.style.color = "red";}
else{
  span.style.color = "black";
}
}
);
Form Validation
let nm= document.querySelector("#name")
let form = document.querySelector("form");
form.addEventListener("submit",function(dets){
dets.preventDefault();
if(nm.value.length<=3){
 document.querySelector("#hide").style.display= "initial" ;}
else{
    document.querySelector("#hide").style.display= "none" ;}
const regex="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"";
 let ans = regex.test("aa@a");
 console.log(ans);
// });
