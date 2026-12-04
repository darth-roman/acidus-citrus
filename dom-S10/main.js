// function sayHelloToUser(msg, user="Unknowm"){
//     console.log(`Hello ${user}, you have this message: ${msg} on ${new Date()}`);
//     // console.log("Hello "+ user + ", you have this message: "+msg+" on "+ new Date());
// }

// sayHelloToUser("Hello there!")

// console.log(document.body.textContent);
// // document.body.innerHTML = "<h1>You have been hacked</h1>"
// // document.body.style.background = 'red'


// console.log(document.querySelector(".input:nth-child(6)"));

const nameInput = document.querySelector("#name")
const noteInput = document.querySelector("#note")
const priceInput = document.querySelector("#price")
const genderInput = document.querySelector("#gender")
const quantityInput = document.querySelector("#quantity")
const volumeInput = document.querySelector("#volume")
const addButton = document.querySelector("#btn-add")
const perfumContainer = document.querySelector(".perfums")

addButton.onclick = function(e){
    e.preventDefault()
    let perfum = buildPerfum({name: nameInput.value, price: priceInput.value})
    perfumContainer.appendChild(perfum)
    // perfumContainer.innerHTML += `
    //     <div class="perfum">
    //         <h2>${nameInput.value}</h2>
    //         <p>${priceInput.value} DA</p>
    //         <p class="quantity">${quantityInput.value} bottle</p>
    //         <p class="vol">${volumeInput.value} ml</p>
    //         <p class="note">${noteInput.value}</p>
    //         <p class="gender">${genderInput.value}</p>
    //     </div>
    // `


}

function buildPerfum(information){
    let parent = document.createElement("div")

    let h2 = document.createElement("h2")
    h2.textContent = information.name

    let p = document.createElement("p")
    p.textContent = information.price


    parent.appendChild(h2)
    parent.appendChild(p)

    return parent
}


