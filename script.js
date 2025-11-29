let main = document.getElementById("main");
let arr =
["https://img.pokemondb.net/sprites/home/normal/2x/bulbasaur.jpg",
"https://i.pinimg.com/736x/a4/11/f9/a411f94f4622cfa7c1a87f4f79328064.jpg",
"https://i.pinimg.com/736x/2a/b7/bd/2ab7bd33a9bf06c5bfb48668801fdda8.jpg",
"https://i.pinimg.com/736x/95/c7/9a/95c79ae840bcb525dfbd86fa117e8fd3.jpg",
"https://i.pinimg.com/736x/e7/69/a2/e769a266ff49fcca07ee75066ed53dc3.jpg",
"https://i.pinimg.com/736x/c6/cc/3e/c6cc3ecaafc5ee058c976375d7af3989.jpg"];

let s = "";
for(let i=1;i<=48;i++){
    let r = Math.floor(Math.random()*6);
    s += `<div class="card"><img src=${arr[r]}></img></div>`;
}
main.innerHTML = s;
