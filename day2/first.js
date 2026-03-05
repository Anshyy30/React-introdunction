 const element=React.createElement("h1",{id:"first" ,className:"one",style:{backgroundColor:"blue",fontSize:"30px",color:"white"}},"Hello Coder Army")
 const element2=React.createElement("h1",{id:"first" ,className:"one",style:{backgroundColor:"blue",fontSize:"30px",color:"white"}}," Coder Army")
     const div1=React.createElement("div",{},[element,element2]); 



//   ReactDOM.render(element,document.getElementById('root'))
   const root=ReactDOM.createRoot(document.getElementById('root'))
//    root.render(element)
//    root.render(element2)

   //ek bar me ek hi data render hoga aur purana wala hat jayega aur naya wala show hoga
//    agr dono ko sath me print krna hai to ek div me dono ko children bhejenge aur usko render krenege
root.render(div1);


//JSX----->  



