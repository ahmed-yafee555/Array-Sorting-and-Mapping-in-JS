let my_array = [35 ,535, 535, 243 ,538 , - 8583 , -985385 ];
document.getElementById("array").textContent = my_array;

function ascending() {
    my_array.sort(function(a,b) {return a - b});
    document.getElementById("result").textContent = my_array;
}
function descending(){
    my_array.sort(function (a,b) {return b - a })
    document.getElementById("result").textContent = my_array;    
}


function mapping_array(num) {
    return num * 10;
}
let newArray = my_array.map(mapping_array);
document.getElementById("product_value").textContent = newArray;

function evaluation(){
    let x = 200;
    let y = 423;

    let a= eval("x+y");
    let b = eval("4*4");
    let c = eval("y-x");


    let result = a + b + c;
    document.getElementById("result2").textContent = result;
}