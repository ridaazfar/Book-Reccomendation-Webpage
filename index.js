const genre = document.getElementById("genre");
const result = document.getElementById("result");
const images = document.getElementById("images");
let fiction = ["The Book Theif", "Peer-e-Kamil", "Anxious People", "Tommorrow and Tommorrow and Tommorrow"];
let fantasy = ["Viscious", "These Violent Delights", "This Savage Song", "Once Upon a Broken Heart"];
let mystery = ["The Boyfriend", "And then there were None", "The Silent Patient", "The Maidens"];
let scifi = ["The Maze Runner", "Dune", "Project Hail Mary", "Dark Matter"];
let romance = ["Fangirl", "Normal People", "All Rhodes lead here", "Pride and Prejudice"];
let img1 = ["TbT.jpg","Pk.jpg","Ap.jpg","TTT.jpg"];
let img2 = ["Vis.jpg","TvD.jpg","Tss.jpg","Ouabh.jpg"];
let img3 = ["Tboy.jpg","AttwN.jpg","TsP.jpg","Tmaid.jpg"];
let img4 = ["TmR.jpg","dune.jpg","PhM.jpg","Dm.jpg"];
let img5 = ["Fangirl.jpg","Np.jpg","Arlh.jpg","PaP.jpg"];

function giveBook()
{
   if(genre.value == "Fiction")
   {
    let book = Math.floor(Math.random() * fiction.length);
    result.textContent = `You may like ${fiction[book]}`;
    images.innerHTML = `<img src="${img1[book]}" alt="Book Cover">`;
   }

   else if(genre.value == "Fantasy")
   {
    let book = Math.floor(Math.random() * fantasy.length);
    result.textContent = `You may like ${fantasy[book]}`;
    images.innerHTML = `<img src="${img2[book]}" alt="Book Cover">`;
   }

   else if(genre.value == "Mystery")
   {
    let book = Math.floor(Math.random() * mystery.length);
    result.textContent = `You may like ${mystery[book]}`;
    images.innerHTML = `<img src="${img3[book]}" alt="Book Cover">`;
   }

   else if(genre.value == "Science Fiction")
   {
    let book = Math.floor(Math.random() * scifi.length);
    images.innerHTML = `<img src="${img4[book]}" alt="Book Cover">`;
    result.textContent = `You may like ${scifi[book]}`;
   }

   else if(genre.value == "Romance")
   {
    let book = Math.floor(Math.random() * romance.length);
    result.textContent = `You may like ${romance[book]}`;
    images.innerHTML = `<img src="${img5[book]}" alt="Book Cover">`;
   }

   else{
    result.textContent = "Please Select a Genre";
   }
}

