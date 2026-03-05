     

// const header1=document.createElement('h1');
// header1.innerText="hello coder army";
// header1.style.backgroundColor=" purple";
// header1.style.color="white";
// header1.style.fontSize="40px";

// const header2=document.createElement('h2');
// header2.innerText="what are you doing";
// header2.style.backgroundColor=" beige";
// header2.style.color="black";
// header2.style.fontSize="40px";

// const root=document.getElementById("root");
// root.append(header1);
// root.append(header2);
     
     
     
     //react=object
     const React={
    createElement:function(tag,style,children){
       const element= document.createElement(tag);

     if(typeof children==="object")
   {
        for(let value of children){
            element.append(value);
   }
   }
    else
       element.innerText=children;

       for(let key in style){
        element.style[key]=style[key];
       }
       return element;
    }
}
const ReactDOM={
    render: function(element,root){
        root.append(element);
    }
}

const header1=React.createElement('h1',{fontSize:"40px",backgroundColor:"purple",color:"white"}, "hello coder army");
const header2=React.createElement('h2',{fontSize:"30px",backgroundColor:"beige",color:"black"}, "what are you doing");
//unordered list
//html
//css
//js
const li1=React.createElement('li',{}, "HTML");
const li2=React.createElement('li',{}, "CSS");
const li3=React.createElement('li',{}, "JavaScript");
const unol=React.createElement("ul",{fontSize:"30px",backgroundColor:"beige",color:"black"},[li1,li2,li3])




//reactdom=object

ReactDOM.render(header1,document.getElementById("root"))
ReactDOM.render(header2,document.getElementById("root"))
ReactDOM.render(unol,document.getElementById("root"))

