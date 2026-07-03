// //===================Function===================
// function myFunction(number1,number2,number3) {
//     console.log("This is function");
    
//     console.log(number1 + number2 + number3);
    
// }
// myFunction(50,4,6)



// //=======================eita r ekta function==============
// function myName(num1,num2,num3) {
//     return 'Hridoy practices'+(num1,num2,num3);
    
// }
// console.log(myName(50,4,6));
// //=======================eita r ekta function==============
// function Myp(n1,n2,n3) {
//     return 'Hridoy or theree numbers:'+(n1+n2 -n3)
    
// }
// let X = Myp(20,30,10)
// console.log(X);

// //=======================this is global variable function==============

// let x = 'this is global veriable'
// function redy(nu1,nu2,n3) {

//     console.log(x); 
//     return redy(nu1,nu2,n3);

// }
// let sum =redy(50,20,6)
// console.log(sum);

// //=======================this is  local variable function==============

// function Localvariable(Lo1,Lo2,Lo3) {
//     let y ='this is local variavle'
//     console.log(y);
    

//     return 'Sum of three number:'+(Lo1+Lo2+Lo3)
// }
// let sum1 = Localvariable(10,20,30)
// console.log(sum1);

// //=================== Alada Function =============
function four(Callback) {
   let b = 'this is local variable';
   Callback()
}

function print() {
   console.log('This is print function');
}

let sum = four(print);
// console.log(`${print}`);

// ===========eita holo dom er kaj==============
// let one = document.getElementById ('one');
// let two = document.getElementById ('two');
// let three = document.getElementById('three');

// one. innerText = 'demo text one updated'
// two.innerText ='demo text three update'
// three.innerText ='demo text three update'

//==============abr r ekta niom holo emon =================
function updateDomValu(id, text) {
    let element = document.getElementById(id)
    element.innerText = text
}
updateDomValu ('one','Hridoy is comming');
updateDomValu ('two', 'This is two');
updateDomValu ('four', 'ekhon 4 number step');
updateDomValu ('five', 'Hasan is comming our selun');
updateDomValu ('six','Hridoy vai onek try kore kisu korar jonno')



// ===========Function try kori ===========
function ornob(good , bed ,nothing) {
    console.log(good + bed + nothing);
    
}
ornob(10,20,30)

function alif(ontor,abir ,rahat) {
    return 'alif vai return kore ekta maan' + (ontor + abir + rahat);
}
console.log(alif(30,30,40,));

