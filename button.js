// Reusable button handler
document.addEventListener("click", function (event) {
  const button = event.target.closest(".btn");
  if (!button) return;

  const action = button.dataset.action;

  switch (action) {
    case "save":
      alert("Save action triggered");
      break;

    case "cancel":
      alert("Cancel action triggered");
      break;

    case "delete":
      alert("Delete action triggered");
      break;

    default:
      console.log("No action assigned");
  }
});
