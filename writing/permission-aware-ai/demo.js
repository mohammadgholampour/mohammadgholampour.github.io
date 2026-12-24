const demo = document.getElementById("demo");
const reply = demo.querySelector(".reply");
const replies = {
  director:
    "Customers owe <strong>158,000</strong> across all three projects.",
  manager:
    "Customers in Project B owe <strong>36,500</strong>. You don’t have access to the other projects.",
};
function show(person) {
  for (const row of demo.querySelectorAll("tbody tr")) {
    const hidden = row.dataset.hiddenFor === person;
    row.classList.toggle("closed", hidden);
    if (hidden) row.setAttribute("aria-hidden", "true");
    else row.removeAttribute("aria-hidden");
  }
  reply.innerHTML = replies[person];
}
demo.addEventListener("change", (e) => show(e.target.value));
// Browsers can restore the last choice after a reload.
show(demo.querySelector("input:checked").value);
