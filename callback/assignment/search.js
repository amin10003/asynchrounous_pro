console.log("Search Assignment using callback")
//DOM
const searchBar = document.getElementById("searchbar")
const searchBtn = document.getElementById("search_btn")

// console.log(searchBar)


function searchFun(display_result) {
    console.log("This is a call back function")
    setTimeout(() => {
        searchBar.textContent = ""
        const searchedItem = searchBar.textContent
        display_result()
    }, 5000)
}

// searchBar(() => {
   
// })

function display_result(searchedItem) {
     const result = searchedItem.textContent
    console.log(result)
    const p_result = document.createElement("p")
    p_result.textContent = resultzz
    result.appendChild(p_result)

}

// display_result()

// searchBar(display_result)


// //HEAD START GIVEN:

// const searchInput = document.getElementById("searchbar")
// const searchButton = document.getElementById("search_btn")

// function search() {
    
// }