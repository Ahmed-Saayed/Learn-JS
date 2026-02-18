//window object can controls all your browser


document.write(typeof true);
console.log('hiiiiiiiiiiiiii');
//window.print();
//window.alert('stooop');
//document.querySelector('h1').style.color = 'red';
//document.writeln('<h2>we can do it</h2>');



//*********************

let name = "ahmed";
let age = 22;
console.log(name + ' ' + age);
console.log(`${name}  ${age}`);


console.log(Math.floor(3 / 4));
console.log(parseInt(3 / 4));
console.log(parseFloat(3 / 4));
/*
let x = window.prompt();
console.log(x + "pounds")
*/
let name2 = "PatoP GOOOJ goo gogogo";
console.log(name2.repeat(2));
console.log(name2.indexOf('Pa',1));     // and lastindexof 
console.log(name2.slice(2,4));
console.log(name2.split(' ', 2));
console.log(name2.startsWith('to', 2));


let arr = [1, 's', [2,3]];
console.log(arr[2][0]);

arr.push('haha', 'hhehe');
arr.unshift('haha', 'hhehe');
console.log(arr);

console.log(arr.shift());
console.log(arr.pop());
console.log(arr.includes('hah'));
console.log(arr.join('-'));

let arr2 = [1, 2, 3];
let arr3 = [4, 5, 6];
console.log(arr2.sort());       //reverse();
console.log(arr2.concat(arr3));         // may gives the concat multiple arrays or strings
let e = arr2.concat(arr3);
console.log(e);  


/*
let em = prompt();
let em2 = "ah".toUpperCase().trim();           // to lower.... and trim cut any spaces before and after the string not inside it
console.log(em == em2);

console.log(5 == '5');
console.log(5 === '5');             // triple equal compair values and datatypes


let role = prompt("Enter Ur Role");
if(role == "admin")
    document.writeln("Hi manager");
else if(role == "mody")
    document.writeln("yad ya moody");
else
    document.writeln("am4y yalla");
*/

let name3 = 3 > 5 ? "yea" : 3 < 5? "yea2" : "noo";
console.log(name3);
/*
let number_Of_Prints = prompt("number of prints");
for(let i = 0; i < number_Of_Prints;i++)
    document.writeln("<h1>Hello </h1><br>");
*/


let ret = function(val, div){
    return val / div;
}

console.log(parseInt(ret(1,2)));

function vod(){
    console.log("void fun and can return if you want XD");

    return 1;
}

console.log(vod());

function call(...arr){
    console.log(arr);
}

call(1,2,3,4,5,5,5);

let clss = {
    name:"ahmed",
    color:['yellow', 'white', 'blue'],

    meth: (x,y) => x * y,
    meth2 : function(x,y){
        return x + y;
    },

    clss2 : {
        first:1,
        second:2
    }
};

console.log(clss);
console.log(clss.color[2]);
console.log(clss.clss2.first);

user = {

}

user.myname = 'pato';               // if i create it in class this line will reassign it
console.log(user.myname);

// document can reach any thing in html or photos or ....
//idd = document.getElementById();  when gives id can access any element in HTML
let ii = document.getElementsByClassName('haha1')[1];
ii.style.color = 'blue';
console.log(ii);

let jj = document.getElementsByTagName('h3')[1];
jj.style.color = 'red';
console.log(jj);

let j = document.querySelector('h1'); // can make . and name of class or # and name of id  as css bzabt and it get the fitrst h1 in html page
j.style.color = 'green';
console.log(j);

let a = document.querySelectorAll('h1')[0]; // can make . and name of class or # and name of id  as css bzabt
a.style.color = 'yellow';
console.log(a);


let links = document.links[1];
links.href = "https://github.com/ahmed-saayed";
console.log(links);

let ele = document.getElementById('sibling');
ele.nextElementSibling.innerHTML = 'test';
console.log(ele.nextElementSibling);
console.log(ele.previousElementSibling);
console.log(ele.parentElement);

// ele.previousSibling gets any thing not neccessary element before the mentioned element

let contai = document.createElement('div');
let head = document.createElement('h2');
let img = document.createElement('img'); 
img.src = 'images/222.png';

let content = document.createTextNode('hellowww ');
head.appendChild(content);
contai.appendChild(head);
contai.appendChild(img);
document.body.appendChild(contai);      // can make equal and it will reset body to default 
contai.style.backgroundColor = 'blue';
console.log(contai);


let button = document.getElementById('Change BackgroundColor'),   // both point to the same id so any changes happens in id html
    button2 = document.getElementById('Change BackgroundColor');
function changeclr(){
    document.body.style.backgroundColor = 'violet';
}

button.onclick = changeclr;

button2.addEventListener('click', () => {
    document.body.style.backgroundColor = 'red';
});
button2.addEventListener('click', () => {
    button2.style.backgroundColor = 'violet';
});
button2.addEventListener('click', () => {
    button2.style.color = 'blue';
});


let bef = document.getElementById('before');
let within = document.getElementById('within');
let after = document.getElementById('after');
let conten = document.getElementById('content');
let div = document.getElementById('div');

div.style.backgroundColor = 'green';
div.style.height = '50px';

bef.onclick = function(){
    div.before(conten);
}
after.onclick = function(){
    div.after(conten);
}
within.onclick = function(){
    div.append(conten);
}
 
let testtoggle = document.getElementById('testtoggle');
testtoggle.onclick = () =>{
    testtoggle.classList.toggle("newclass");
}


let scrol = document.getElementById('scroll');
window.onscroll = () => {
    if(scrollY >= 700)
        scrol.style.display = 'block';
    else
        scrol.style.display = 'none';
}
scrol.onclick = function() {
    scroll({
        top: 0,
        left: 0,
        behavior: "smooth"
    });
}


console.log(screen.width);
console.log(screen.height);
console.log(location.href);

setTimeout(function(){
    console.log('test');
}, 4000);

let timer = 0;
let repeat = setInterval(function(){
   // document.writeln(timer++);
   if(timer == 4)
         clearInterval(repeat);

    console.log(timer++);
}, 1000);


localStorage.me = 'ahmed';                                // localStorage.setItem('me', 'ahmed')       alternative definition
console.log(localStorage.me);                            //console.log(localStorage.getItem('me'));

let ob = localStorage.him = JSON.stringify( {           // ob is a simple copy not reference
    name: 'pato',
    age: 22,
    fav:['football', 23, 'swimming']
})

console.log(ob);
console.log(JSON.parse(localStorage.him));

//localStorage.removeItem('type');          to remove
console.log(localStorage.key(0));
console.log(localStorage.key(1));


function setBackground(color){
    document.body.style.background = color;
    localStorage.color = color;
}

if('color' in localStorage)
        document.body.style.background = localStorage.color;