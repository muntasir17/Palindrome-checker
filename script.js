let scrollRevealOption = {
    distance: "15px",
    duration: 500,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 500,
});

let inp = document.querySelector(".inp");
let btn = document.querySelector(".btn");
let result = document.querySelector(".result");
btn.addEventListener("click",()=>{
let input = inp.value;
let palindrom = input.split("").reverse().join("");
if(input === ""){
  result.innerHTML = `Enter a word`;
}else{
  if(input === palindrom){
      result.innerHTML = `It's a Palindrome`;
  }else{
     result.innerHTML = `It's not Palindrome`;
  }
}
});


