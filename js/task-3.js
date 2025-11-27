const input = document.querySelector("#name-input");
  const output = document.querySelector("#name-output");

  input.addEventListener("input", () => {
    const temizle = input.value.trim();

    output.textContent = temizle === "" ? "Anonymous" : temizle;
  });
