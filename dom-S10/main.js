// function sayHelloToUser(msg, user="Unknowm"){
//     console.log(`Hello ${user}, you have this message: ${msg} on ${new Date()}`);
//     // console.log("Hello "+ user + ", you have this message: "+msg+" on "+ new Date());
// }

// sayHelloToUser("Hello there!")

// console.log(document.body.textContent);
// // document.body.innerHTML = "<h1>You have been hacked</h1>"
// // document.body.style.background = 'red'


// console.log(document.querySelector(".input:nth-child(6)"));

// const nameInput = document.querySelector("#name")
// const noteInput = document.querySelector("#note")
// const priceInput = document.querySelector("#price")
// const genderInput = document.querySelector("#gender")
// const quantityInput = document.querySelector("#quantity")
// const volumeInput = document.querySelector("#volume")
// const addButton = document.querySelector("#btn-add")
// const perfumContainer = document.querySelector(".perfums")

// addButton.onclick = function(e){
//     e.preventDefault()
//     let perfum = buildPerfum({name: nameInput.value, price: priceInput.value})
//     perfumContainer.appendChild(perfum)
//     // perfumContainer.innerHTML += `
//     //     <div class="perfum">
//     //         <h2>${nameInput.value}</h2>
//     //         <p>${priceInput.value} DA</p>
//     //         <p class="quantity">${quantityInput.value} bottle</p>
//     //         <p class="vol">${volumeInput.value} ml</p>
//     //         <p class="note">${noteInput.value}</p>
//     //         <p class="gender">${genderInput.value}</p>
//     //     </div>
//     // `


// }

// function buildPerfum(information){
//     let parent = document.createElement("div")

//     let h2 = document.createElement("h2")
//     h2.textContent = information.name

//     let p = document.createElement("p")
//     p.textContent = information.price


//     parent.appendChild(h2)
//     parent.appendChild(p)

//     return parent
// }

// const inputs = document.querySelectorAll("input") 
$$ = document
const btn = document.querySelector("button")
const nameInput = document.querySelector("#name")
const noteInput = document.querySelector("#note")
const priceInput = document.querySelector("#price")
const genderInput = document.querySelector("#gender")
const quantityInput = document.querySelector("#quantity")
const volumeInput = document.querySelector("#volume")
const perfumsContainer = document.querySelector(".perfums-container")
let values = []

btn.addEventListener("click", function(e){
    e.preventDefault()
    // inputs.forEach(input => {
    //     // if (input.value) 
    //     if(input.value === "") {
    //         input.style.border = "1px red solid"
    //         input.style.display = "block"
    //         let msg = document.createElement("small")
    //         msg.textContent = "Must be full"
    //         input.after(msg)
    //     }else{
    //         input.style.border = "1px green solid"
    //         input.style.display = "block"
    //         values.push(input.value)}
    //     })

    // console.log(values);
    
    const perfum = {
        name: nameInput.value,
        note: noteInput.value, 
        price: priceInput.value,
        gender: genderInput.value,
        quantity: quantityInput.value,
        volume: volumeInput.value
    }

    // perfumsContainer.innerHTML = `
    // <div class="perfum">
    //         <h2>${perfum.name}</h2>
    //         <p>${perfum.price} DA</p>
    //         <p class="quantity">${perfum.quantity} bottle</p>
    //         <p class="vol">${perfum.volume} ml</p>
    //         <p class="note">${perfum.note}</p>
    //         <p class="gender">${perfum.gender}</p>
    //     </div>
    // `
    buildPerfum(perfum)

})


function buildPerfum(perfum){
    let div = $$.createElement("div")
    
    let h2 = $$.createElement("h2")
    h2.textContent = perfum.name

    let p1 = $$.createElement("p")
    p1.textContent = perfum.price
    // let p2 = $$.createElement("p")

    // let p3 = $$.createElement("p")

    // let p4 = $$.createElement("p")

    // let p5 = $$.createElement("p")

    div.appendChild(h2)
    div.appendChild(p1)

    perfumsContainer.appendChild(div)
}




