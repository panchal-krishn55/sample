// let obj={
//     name: 'krishn kumar panchal',
//     surname:'bharatpur wale',
//     weight: 50,
//     height:'5 feet 3 inch',
//     sub: function(){
//         console.log("Hiii welcome to krish kumar panchal code studio");
//     }


// }
// console.log(obj);
// obj.sub();

// let arr=[1,2,3,4,5,5,6,6,8]
// console.log(arr);



// let brr=new Array('true',1,true);
// brr.push('NARENDRA');


// brr.pop();
// console.log(brr);



// console.log(typeof(arr));
// console.log(typeof(brr));
// let answerArray=arr.map((Number)=>{
//     return Number*Number;  

// })

// console.log(answerArray);

// arr.push(67); 
// arr.push('manish');
// arr.push('krishn');
// arr.push(8667);

// console.log(arr);

// arr.splice(2,4, 'Mrityunjaya');
// console.log(arr);
// let arr=[100,200,300];
// arr.map((Number,index)=>{
// console.log(Number);
// console.log(index);
// })

let arr=['krishn' , 867876,73456,'minister','cwd', 'bharatpur rajasthan'];
let evenArray=arr.filter((number)=>{
    if(number==='string'){
        return true;
    }
    else{
        return false;
    }
});

console.log(evenArray);