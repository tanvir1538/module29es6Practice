function add(num1,num2){
    return num1+num2;
}
console.log(add(4,5));


function multiply(num1=1,num2=1){
    return num1*num2;
}
console.log(multiply(2));   


// string by default ki rakhbo?
function fullname(first="",last=""){
    return first+' '+last;
}
console.log(fullname('','kabir'));