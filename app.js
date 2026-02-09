//for menu bar

function opn(){
    document.getElementById('on').style.display = 'none';
    document.getElementById('off').style.display = 'block';
    document.getElementById('menu').style.display = 'none';
}

function cls(){
    document.getElementById('on').style.display = 'block';
    document.getElementById('off').style.display = 'none';
    document.getElementById('menu').style.display = 'none';
}

//let cartQuantity = 0;

//function addcart(){
  //  cartQuantity ++;
   // document.getElementById('cq').innerHTML = cartQuantity;
// //}


//add to cart function

let cartQuantity = 0;
function addcart(products){
    if(products === 'prod1'){
        cartQuantity ++;
        document.getElementById("cat").innerText = cartQuantity;
    }else if(products === 'prod2'){
        cartQuantity ++;
        document.getElementById("cat").innerText = cartQuantity;
    }
    else if(products === 'prod3'){
        cartQuantity ++;
        document.getElementById("cat").innerText = cartQuantity;
    }
    else if(products === 'prod4'){
        cartQuantity ++;
        document.getElementById("cat").innerText = cartQuantity;
    }
}
