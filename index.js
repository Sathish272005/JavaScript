let full_name;
full_name = "Sathish";

var last_name;
last_name = "E";

var last_name;
const profession = "Student";

let person;
let person1 = null;

let n1 = 10;
let n2 = "10";
console.log(n1 == n2);
console.log(n1 === n2);
console.log(typeof(n1));
console.log(typeof n2);

if(n1 > 3) {
    console.log(true);
} else {
    console.log(false);
}

n1 > 3 ? console.log(true) : console.log(false);

function greet() {
    console.log("Hello Good Morning");
}
greet();

let callFirstName = function() {
    console.log("Function Expression");
};
callFirstName();

let arrowfn = () => {
    console.log("Arrow Function");
}
arrowfn();

function sum(a,b) {
    console.log(a+b);
}
sum(2,3);

let arr1 = [1, true, "hello"];
console.log(arr1);
console.log(arr1[0]);

arr1[0] = "s";
console.log(arr1);

let arr2 = [1, 2, 3, 4];
arr2.push(5);
console.log(arr2);

arr2.pop();
console.log(arr2);

let newarr2 = arr2.slice(1,4);
console.log(newarr2);

arr2.map((eachData, index) => {
    console.log(eachData, index);
})

let newarr3 = arr2.map((eachData, index) => {
    return eachData * 2;
});
console.log(newarr3);

let newarr4 = arr2.map((ele) => ele / 2);
console.log(newarr4);

let newarr5 = arr2.filter((ele, index) => {
    return ele < 5;
});
console.log(newarr5);
console.log(arr2);

let newarr6 = arr2.find((ele, index) =>{
    return ele === 3;
});
console.log(newarr6);

let laptopobj = {
    name:"acer",
    ryzen:"7",
    executeFn: () => {
        console.log("Obj is Executed");
    }
};

console.log(laptopobj.ryzen);
console.log(laptopobj["name"]);
laptopobj.executeFn();

console.log(arr2.length);

laptopobj.name="HP";
laptopobj["cost"]="67000";
console.log(laptopobj);

for(let i in laptopobj){
    console.log(laptopobj);
    console.log(laptopobj[i]);
}

arr2.forEach((eachEle) => {
    console.log(eachEle);
})

let arr3 = [1,2,3,4,5,6];
let [firstValue, secondValue] = arr3;
console.log(firstValue, secondValue);

let {ryzen} = laptopobj;

console.log(`${n1+n1}`);

let a1 = [1,2,3];
let a2 = [4,5,6];
let newarr7 = [...a1, ...a2];
console.log(newarr7);

function sumRest(...nums)
{
    console.log(nums);
}
sumRest(1,2);