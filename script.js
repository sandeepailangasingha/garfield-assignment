let select = document.getElementById("characterSelect");
let image = document.getElementById("characterImage");

select.addEventListener("change", function() {

let character = select.value;

if(character != ""){
image.src = "images/" + character + ".jpg";
}

});