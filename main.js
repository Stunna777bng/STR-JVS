document.addEventListener("DOMContentLoaded", () => {
  const darkButton = document.querySelector("button#dark");
  console.log("we are ready", darkButton);
  darkButton.addEventListener("click", () => {
    console.log("tobetsa button");
    document.querySelector("body").classList.add("dark-mode");
  });

  /* 
  when i click on the light button i want to rempve the dark-mode*/
  const lightButton = document.querySelector("button#lite");
  lightButton.addEventListener("click", () => {
    console.log("tobetsa button");
    document.querySelector("body").classList.remove("dark-mode");
  });
});
