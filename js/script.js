// alert ("hi");
// confirm("yes or no");
// console.log(3*5);
// console.log(3+5);
// console.log(5-3);
// console.log(15/3);
// console.log(false);
// console.log(true);
// var mrt=1379;
// console.log(mrt);
// let mrt=1379;
// console.log(mrt);
// const mrt=1379;
// console.log(mrt)
/* let mrt=15;
{
    let mrt=18;
    console.log(mrt);
}
console.log(mrt); */

let mrt=195;
{
    let mrt=175;
    console.log(mrt +10);
}
console.log(mrt-10);

function mrt1(){
    console.log("first");
}

function mrt2(x , y){
    console.log(x + y);
}
mrt2 (15,9);
mrt2 (30,15); 


function mrt3(x , y){
    console.log(x - y);
}
mrt3 (15,9);
mrt3 (30,15);

function mrt4(x , y){

}
function divide(x , y , z , w) {
    console.log(((x+y)-z)/w);
}
divide(85 , 10 , 5 , 3);

function mrt4(x , y) {
    return x + y;
}
alert (mrt4(15 , 8));

/* arrow function */

const mrtt = (x,y) => {
console.log(x-y);
};
mrtt(15,8);
