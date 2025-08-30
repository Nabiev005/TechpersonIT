document.addEventListener("DOMContentLoaded", () => {
  const lessons = document.querySelectorAll(".lesson");
  const progressFill = document.getElementById("progress-fill")
  const progressPercent = document.getElementById("progress-percent")

  // Сабактардын абалын жуктоо
  lessons.forEach((lesson, index) => {
    if (localStorage.getItem(`lesson${index}`) === "checked") {
      lesson.checked = true
    }
  })

  // Прогрессти эсептоо функциясы
  function updateProgress() {
    let total = lessons.length;
    let completed = 0;

    lessons.forEach((lesson, index) => {
      if (lesson.checked) {
        localStorage.setItem(`lesson${index}`, "checked");
        completed++
      } else {
        localStorage.removeItem(`lesson${index}`)
      }
    })

    let percent = Math.round((completed / total) * 100);
    progressFill.style.width = percent + "%"
    progressPercent.textContent = percent + "%"
  }

  // Сабак озгоргондо прогресс жанылоо
  lessons.forEach(lesson => {
    lesson.addEventListener("change", updateProgress)
  })

  // Баштапкы абалды жаныртуу
  updateProgress()
})