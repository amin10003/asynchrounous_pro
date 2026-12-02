//Callback Hell

proceesingFood(() => {
  console.log("waiting Food");
  eatFood(() => {
    console.log("Eating Food");
    washHands(() => {
      console.log("Washing hands");
    });
  });
});
