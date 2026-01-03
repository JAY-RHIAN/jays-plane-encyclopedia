(() => {
  const result = document.getElementById("result");
  const answered = new Map(); // q -> true/false

  function updateResult() {
    const total = 3;
    const correct = [...answered.values()].filter(Boolean).length;
    const done = answered.size;

    if (done === 0) {
      result.textContent = "Pick an answer to start the quiz.";
      return;
    }
    if (done < total) {
      result.textContent = `So far: ${correct}/${done} correct. Keep going!`;
      return;
    }
    result.textContent = `Finished! You got ${correct}/${total} correct. ✈️`;
  }

  document.querySelectorAll("button[data-q][data-a]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const q = btn.getAttribute("data-q");
      const isRight = btn.getAttribute("data-a") === "right";

      // lock one answer per question
      if (answered.has(q)) return;

      answered.set(q, isRight);

      // disable sibling buttons for that question
      document.querySelectorAll(`button[data-q="${q}"]`).forEach((b) => {
        b.disabled = true;
        b.style.opacity = "0.7";
      });

      // give quick feedback on clicked one
      btn.style.opacity = "1";
      btn.style.transform = "scale(1.02)";

      updateResult();
    });
  });

  updateResult();
})();
