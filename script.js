let total = 0;

function enroll() {
  total++;
  document.getElementById("count").innerText = total;
  alert("You have successfully enrolled!");
}

function showDetails(id) {
  let box = document.getElementById(id);

  if (box.style.display === "block") {
    box.style.display = "none";
  } else {
    box.style.display = "block";
  }
}
