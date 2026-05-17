let num=[0,1,2,3,4,5,6,7,8,9]
let operators=["AC","()","%","/","*","-","+","=",".",]
const box=document.getElementById("box");
num.forEach(function(numbers){
const data=`<button class="elements"id=${numbers} onclick="operand(${numbers})">${numbers}</button>`

box.insertAdjacentHTML("beforeend",data);

})
operators.forEach(function(opt){

var data=`<button class="elements"id="${opt}" onclick="operand('${opt}')">${opt}</button>`  
  
  
box.insertAdjacentHTML("beforeend",data);

})
let clicked="";
let n=1;  
function operand(number)
{
if(number=='AC')
{
clicked="";

}else if(number === 'X')
{
    clicked = clicked.slice(0, -1);
}
else if(number==='()')  
{  
    
    if(n%2!=0)  
    {  
        clicked+="(";  
        
    }  
    else{  
        clicked+=")"  
        
    }  
  n++;
}  
else if(number==='=')  
{    
    if(check(clicked))  
    {  
    clicked="error"  
    }  
    else{  
        clicked=eval(clicked).toString();  
    }  
      
}  
else if(clicked==="error")  
{  
    clicked="";  
}  
else  
{  
    clicked+=number  
}  
display(clicked);

}
function display(element){
const total=document.getElementById("total");
total.textContent=element;
}
function check(expression)
{
let first=expression[0];
let last=expression[expression.length-1];
let opt=["%","/","*","-","+",".",]
if(opt.includes(first)||opt.includes(last))
{

return true;  
}  
return false;

}