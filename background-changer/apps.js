let color=[" red ","yellow","blue","olive","purple","pink","gray"];


let heading=document.getElementById("heading");
let para=document.getElementById("para");

function changecolor(){
    let  disco=Math.floor(Math.random() * color.length)
    document.body.style.background=color[disco];
}

function changetext(){
    let  multi=Math.floor(Math.random() * color.length)
    heading.style.color=color[multi];
    para.style.color=color[multi ]
}