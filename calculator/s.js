let previp='';
let currip='';
let opt='';
let re=document.querySelector('.result');
let cont=document.querySelector('.game');
let boxes=document.querySelectorAll('.box');
let final=document.querySelector('#equals');
let c=document.querySelector('#cancel');
let history = [];
const maxLength = 10; 


const calculate=()=>{
 let prev=parseFloat(previp);
 let curr=parseFloat(currip);
 let result;
 switch(opt){
    case '+':
        result=prev+curr;
        break;
    case '-':
        result=prev-curr;
        break;
    case '*':
        result=prev*curr;
        break;
    case '/':
        if(curr===0){
            alert("not defined ");
            return;
        }else{
        result=prev/curr;
        break;}  
        default:
            return;
 }
 currip=result.toString();
 opt='';
 previp='';


    re.textContent = currip;
 
}

boxes.forEach(box => {
    box.addEventListener('click', () => {
        const value = box.innerText;
        

        
        if (!isNaN(value)) {
            if (opt === '') {
                previp += value;
                history.push(value);
            } else {
                currip += value;
                history.push(value);
            }
        }
       
        else if (['+', '-', '*', '/'].includes(value)) {
            if (previp === '') return; 
            if (opt !== '' && currip !== '') {
                calculate(); 
                previp = currip;
                currip = '';
            }
            opt = value;
            history.push(value);
        }
        
        else if (value === '=') {
            if (previp !== '' && currip !== '' && opt !== '') {
                calculate();
            }
            return; 
        }

        if (history.length > maxLength) {
            history.shift();
        }

        re.textContent = history.join(' ');
    });
});
c.addEventListener('click',()=>{
   
   previp='';
   currip='';
   opt='';
   history=[];
   re.textContent='';
   return;
})