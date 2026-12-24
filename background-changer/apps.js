let color=[" red ","yellow","blue","olive","purple","pink","gray"];
let paratheme=[  "#FFFFFF"+   "#F8F9FA", "#E0E0E0",  "#FFD166", "#A8DADC", "#BDB2FF", "#FFADAD", "#CAFFBF"];


let heading=document.getElementById("heading");
let para=document.getElementById("para");

function changecolor(){
    let  disco=Math.floor(Math.random() * color.length)
    document.body.style.background=color[disco];
}

function changetext(){
    let  themes=Math.floor(Math.random() * paratheme.length)
    heading.style.color=color[themes];
    para.style.color=color[themes]
}