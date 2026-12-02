//use promise to order food

function orderFood() {
  return new Promise((resolve, reject) => {
    console.log("Ordering food");
    setTimeout(() => {
        const restaurantOpen = true;
        const delayedFood = false
        if (restaurantOpen && delayedFood) {
           resolve("sorry for the delay, it was due to high jam in the street")
        
      } else if (restaurantOpen ) {
         resolve("Food ordered is ready");
      } else {
        reject("Food oredered is not ready, because restaurant is closed");
      }
    }, 2000);
  });
}

orderFood()
  .then((message) => {
    console.log(message);
    return "Eating Food";
  })
  .then((msg) => {
    console.log(msg);
    return "Washing dishes";
  }).then((mssg) => {
      console.log(mssg)
  })
  .catch((error) => {
    console.error(error);
  });
