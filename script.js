let right = document.querySelector(".right")
let left = document.querySelector(".left")
let text= document.querySelectorAll(".text")



for (textitem of text) {
    textitem.addEventListener("dragstart", function (e) {
        let selected = e.target

        right.addEventListener("dragover", (e)=>{
            e.preventDefault()
        })
        right.addEventListener("drop",(e)=>{
e.preventDefault()

right.appendChild(selected)
selected=null
        } )


        left.addEventListener("dragover", (e)=>{
            e.preventDefault()
        })
        left.addEventListener("drop",(e)=> {
            

            left.appendChild(selected)
            selected=null
            
        })
})}




// for (textitem of text) {
//     textitem.addEventListener("dragstart", function (e) {
// let selected = e.target


//         right.addEventListener("dragover", function (e) {  
//             e.preventDefault()
//         })

//         right.addEventListener("drop", function (e) {
//             e.preventDefault()
            
            
//             right.appendChild(selected)
//             selected = null 
//         })
//         left.addEventListener("dragover", function (e) {  
//             e.preventDefault()
//         })

//         left.addEventListener("drop", function (e) {
            
            
            
//             left.appendChild(selected) 
//             selected = null
//         })
//     }

    

// )}