console.log("Solution file")
const searchBtn = document.getElementById("search_btn")
console.log(searchBtn)
const searchInput = document.getElementById("searchbar")
console.log(searchInput)

const result_div = document.getElementById("result_container")
console.log(result_div)


function searchFun(query, callback) {
    console.log("searching ...")

    setTimeout(() => {
        const result = `Search result for : ${query}`
        callback(result)
    }, 2000)
}


function display_result(result) {
    const p = document.createElement("p")
    p.textContent = result

    result_div.appendChild(p)
}

searchBtn.addEventListener('click', () => {
    const query = searchInput.value

    if (query === "") {
        const err_span = document.createElement("span")
        err_span.textContent = "Please Searrch for an item"
        err_span.style.color = "red"
        err_span.style.backgroundColor = "white"
        return
    } 
    searchFun(
        query, 
        display_result
    )
    searchInput.innerHTML = ""
})