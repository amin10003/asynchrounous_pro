//use promise to order food

function orderFood() {
  return new Promise((resolve, reject) => {
    console.log("Ordering food");
    setTimeout(() => {
      const restaurantOpen = false;
      const delayedFood = false;
      if (restaurantOpen && delayedFood) {
        resolve("sorry for the delay, it was due to high jam in the street");
      } else if (restaurantOpen) {
        resolve("Food ordered is ready");
      } else {
        reject("Food oredered is not ready, because restaurant is closed");
      }
    }, 2000);
  });
}

// orderFood()
//   .then((message) => {
//     console.log(message);
//     return "Eating Food";
//   })
//   .then((msg) => {
//     console.log(msg);
//     return "Washing dishes";
//   })
//   .then((mssg) => {
//     console.log(mssg);
//   })
//   .catch((error) => {
//     console.error(error);
//   });

async function handleFood() {
    try {
    //   try catch block handle error efficiently
     console.log("Start");
  const message = await orderFood();
  // here we are waiting the handlefood function until orderFood() is resolved
  console.log(message)
  console.log("Eating Food")
  } catch (error) {
   console.error(error)
  } finally {
    setTimeout(() => {
    console.log("process is done")

    }, 2000)
  }

  //This asynchronous programming will make more sense when we get to fetch data
  //but right know i just want to understand the syntax
  //The orderFood functions has only been called in the  handleFood function
}

handleFood()