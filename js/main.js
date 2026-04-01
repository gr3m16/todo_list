const addTask = () => {
  let ctnMain = document.getElementById("container");
  let inPut = document.getElementById("inpTask");
  let divTasks = document.getElementById("tasks");

  if (inPut.value == "") {
    alert("Please type a task!");
  } else {
    let inDiv = document.createElement("div");
    let inpCbox = document.createElement("input");
    let labInp = document.createElement("label");

    inpCbox.setAttribute("type", "checkbox");
    labInp.textContent = inPut.value;

    divTasks.appendChild(inDiv);
    inDiv.appendChild(inpCbox);
    inDiv.appendChild(labInp);

    inPut.value = "";
  }
};
