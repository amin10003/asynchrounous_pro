console.log("Changing search function  to  async")
const searchInput = document.getElementById("searchbar")
const searchBtn = document.getElementById("search_btn")
const resultDiv = document.getElementById("result_container")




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


searchBtn.addEventListener('click', async  () => {
    const query = searchInput.value;
    try {
        const result = await search_fun(query)
        resultDiv.textContent = result
    } catch (error) {
        console.log("error", error)
    } finally {
        setTimeout(() => {
            console.log("Process done")
        },3000)
    }
    
})