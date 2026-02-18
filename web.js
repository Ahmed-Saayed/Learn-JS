let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');

function CalcTotal(){
    if(price.value != ''){
        let res = +price.value + +taxes.value + +ads.value - +discount.value;

        total.innerHTML = res;
        total.style.background = 'blue';
    }
    else{
        total.innerHTML = '';
        total.style.background = 'red'; 
    }
}

let dataPro = [];
let mood = 'create';
let tmp;

if(localStorage.Product != null)
    dataPro =JSON.parse(localStorage.Product);

submit.onclick = function(){
    let newPro={
        title:title.value.toLowerCase(),
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value.toLowerCase()
    }

    if(mood == 'create'){    
        for(let i = 0; i < newPro.count; i++)
            dataPro.push(newPro)
    }
    else{
        dataPro[tmp] = newPro;
        mood = 'create';
        count.style.display = 'block';
        submit.innerHTML = 'Create';
    }

    localStorage.Product = JSON.stringify(dataPro);
    console.log(dataPro);

    ClearData();
    showdata();
}

function ClearData(){
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';
}

function showdata(){
    CalcTotal();
    let table = '';

    for(let i = 0; i < dataPro.length; i++){
        table += 
        `
                  <tr>
                       <td>${i}</td>
                       <td>${dataPro[i].title}</td>
                       <td>${dataPro[i].price}</td>
                       <td>${dataPro[i].taxes}</td>
                       <td>${dataPro[i].ads}</td>
                       <td>${dataPro[i].discount}</td>
                       <td>${dataPro[i].total}</td>
                       <td>${dataPro[i].category}</td>
                       <td><button onclick = 'updata(${i})' id="update">update</button></td>
                       <td><button onclick = 'deletedata(${i})' id="delete">delete</button></td>
                  </tr>
        `
    }

    document.getElementById('tbody').innerHTML = table;
    
    let btn = document.getElementById('deleteAll');
    if(dataPro.length > 0){
        btn.innerHTML = `
            <button onclick = 'deleteall()'>Delete All(${dataPro.length})</button>
        `
    }
    else
        btn.innerHTML = '';
}

function deletedata(i){
    dataPro.splice(i, 1);
    localStorage.Product = JSON.stringify(dataPro);
    showdata();
}

function deleteall(){
    dataPro.splice(0);
    localStorage.Product = JSON.stringify(dataPro);
    showdata();
}

function updata(i){
    title.value = dataPro[i].title;
    price.value = dataPro[i].price;
    taxes.value = dataPro[i].taxes;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;
    category.value = dataPro[i].category;
    count.style.display = 'none';
    CalcTotal();

    tmp = i;
    mood = 'update';
    submit.innerHTML = 'Update';

    scroll({
        top:0,
        behavior:'smooth',
    })
}

let searchMood = 'title';

function getsearchmood(id){

    let search = document.getElementById('search');
    if(id == 'seachTitle'){
        searchMood = 'title';
        search.placeholder = 'search by title';
    }
    else{
        searchMood = 'category';
        search.placeholder = 'search by category';
    }

    search.focus();
    search = '';
    showdata();
}

function searchdata(value){
    let table = '';
    if(searchMood == 'title'){
        for(let i = 0; i < dataPro.length; i++){
            if(dataPro[i].title.includes(value.toLowerCase()))
                            table += 
        `
                  <tr>
                       <td>${i}</td>
                       <td>${dataPro[i].title}</td>
                       <td>${dataPro[i].price}</td>
                       <td>${dataPro[i].taxes}</td>
                       <td>${dataPro[i].ads}</td>
                       <td>${dataPro[i].discount}</td>
                       <td>${dataPro[i].total}</td>
                       <td>${dataPro[i].category}</td>
                       <td><button onclick = 'updata(${i})' id="update">update</button></td>
                       <td><button onclick = 'deletedata(${i})' id="delete">delete</button></td>
                  </tr>
        `
        }
    }
    else{
        for(let i = 0; i < dataPro.length; i++){
            if(dataPro[i].category.includes(value.toLowerCase()))
                            table += 
        `
                  <tr>
                       <td>${i}</td>
                       <td>${dataPro[i].title}</td>
                       <td>${dataPro[i].price}</td>
                       <td>${dataPro[i].taxes}</td>
                       <td>${dataPro[i].ads}</td>
                       <td>${dataPro[i].discount}</td>
                       <td>${dataPro[i].total}</td>
                       <td>${dataPro[i].category}</td>
                       <td><button onclick = 'updata(${i})' id="update">update</button></td>
                       <td><button onclick = 'deletedata(${i})' id="delete">delete</button></td>
                  </tr>
        `
        }
    }
    
  document.getElementById('tbody').innerHTML = table;
}

showdata();