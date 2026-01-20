const content = document.getElementById("content");
const themeBtn = document.getElementById("themeBtn");

const schedule = {
  pn: [
    ["Іноземна мова", "https://us04web.zoom.us/j/8683630851"],
    ["Фізична культура", ""],
    ["Українська література", "https://meet.google.com/vvh-xrvs-mhn"]
  ],
  vt: [
    ["Інформатика", "https://us04web.zoom.us/j/6983967690"],
    ["Громадянська освіта", "https://meet.google.com/gfr-vcfn-koj"],
    ["Хімія", "https://us05web.zoom.us/j/7095144969"]
  ],
  sr: [
    ["Українська мова", "https://meet.google.com/vvh-xrvs-mhn"],
    ["Математика", "https://us04web.zoom.us/j/77948516750"],
    ["Біологія і екологія", "https://us05web.zoom.us/j/8411452864"]
  ],
  ct: [
    ["Географія", "https://us05web.zoom.us/j/4651634128"],
    ["Хімія", "https://us05web.zoom.us/j/7095144969"],
    ["Фізика і астрономія", "https://us05web.zoom.us/j/9187687466"]
  ],
  pt: [
    ["Фізика і астрономія", "https://us05web.zoom.us/j/9187687466"],
    ["Інформатика", "https://us04web.zoom.us/j/6983967690"],
    ["Всесвітня історія", "https://meet.google.com/ujq-mbbm-qat"],
    ["Математика", "https://us04web.zoom.us/j/77948516750"],
    ["Зарубіжна література", "https://us04web.zoom.us/j/8059940203"]
  ]
};

function showDay(day) {
  content.innerHTML = "";
  schedule[day].forEach(lesson => {
    content.innerHTML += `
      <div class="lesson">
        <b>${lesson[0]}</b>
        ${lesson[1] ? `<a href="${lesson[1]}" target="_blank">Перейти</a>` : ""}
      </div>
    `;
  });
}

themeBtn.onclick = () => {
  document.body.classList.toggle("dark");
};
