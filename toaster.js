//

function createToaster(config) {
  return function (str) {
    let div = document.createElement("div");
    div.textContent = str;
    div.className =
      div.className = `inline-block ${config.theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-100 text-black"} px-6 py-3 rounded shadow-lg pointer-events-none`;

    document.querySelector(".parent").appendChild(div);

    setTimeout(() => {
      document.querySelector(".parent").removeChild(div);
    }, config.duration * 1000);
  };
}

//aik default configuration set karein gy

let toaster = createToaster({
  positionX: "right",
  positionY: "top",
  theme: "dark",
  duration: 3,
});

toaster("Download Done");
// toaster("Download Done");

setTimeout(() => {
  toaster("Aresha Accepted your request");
}, 2000);
