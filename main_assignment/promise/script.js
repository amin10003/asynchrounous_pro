console.log("Changing search function  to  promise")

const searchInput = document.getElementById("searchbar")
const searchBtn = document.getElementById("search_btn")
const resultDiv = document.getElementById("result_container")

// console.log(searchBtn)
// console.log(searchInput)
// console.log(resultDiv)

// function searhcFun(query, callback) {
//     console.log("Searching for an item")
//     setTimeout(() => {
//         const result = `Searched item: ${query}`
//         callback(result)
//     },3000)

// }

// function display_result(result) {

//     const p = document.createElement("p")
//     p.textContent = result
//     resultDiv.appendChild(p)
// }

function search_fun(query) {
    return new Promise((resolve, reject) => {
        console.log("Start searching ...")
        setTimeout(() => {
            if (query === "") {
                reject("Please write something to search")
            } else {
                const result = `Searched item is : ${query}`
                resolve(result)
            }
        }, 3000)
    })
}

searchBtn.addEventListener('click', () => {
    const query = searchInput.value
    search_fun(query)
        .then((result) => {
            resultDiv.textContent = result
        })

        .catch((error) => {
             console.error("Error occurred:", error)
        })
})