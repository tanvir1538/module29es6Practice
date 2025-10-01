const numbers=[2,4,5,6,7,8,9];
// to use spread ... we can copy can found max min and also push pup in non perrimative data types like array and objects 
console.log(...numbers);
const first=numbers;

first.push(5);
console.log(first);
console.log(...numbers);
// here same reference vul hoitasea taie amakea alada akta arrray declare kortea hobea taholea ar referance same hobea na then ak jagae change korlea arek jagaiyea jamela hobea na . okkk 


const second=[...first,4,555,777];
console.log(second);
const max=Math.max(...second);
console.log(max);
const tanvir=Math.min(...second);
console.log(tanvir);
// now we create object 


const introduction ={
    name:'tanvir' ,
    age:21,
    work:'study'
};
console.log(introduction);
const intro2={
    ...introduction,
    position:'web-dev',
    salary:78,
    ...introduction
}
console.log(intro2);


const total=(a,b,c)=> a+b+c;
const total2=console.log(total(2,3,4));
const digit=[2,5,7];
const mew=  total(...digit);
console.log(mew);


// 