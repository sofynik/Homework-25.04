document.addEventListener("DOMContentLoaded", () => {
  // вот это лучше вам не трогать, внутри тултипов оставил подсказки к выполнению задач
  enableTooltips();

  // с этим обьектом вы будете работать
  let button35 = document.querySelector('[data-js="t35-show"]');
  let list35 = document.querySelector('[data-js="t35-list"]');
  button35.addEventListener("click", () => {
    list35.innerHTML = "";
    groupsData.groups.forEach((group) => {

      let item = document.createElement("li");
      item.textContent = group.title;
      list35.append(item);
    });
  });

  let buttons36 = document.querySelectorAll("[data-js='t36-buttons'] .btn");
  let list36 = document.querySelector("[data-js='t36-list']");
  buttons36.forEach(button => {
    button.addEventListener("click", () => {
      let groupId = button.dataset.groupId;
      let group = groupsData.groups.find(g => g.id === groupId);
      list36.innerHTML = "";
      group.students.forEach(student => {
        let li = document.createElement("li");
        li.textContent = student.name; 
        list36.appendChild(li);
      });
    });
  });




  let buttons37 = document.querySelectorAll("[data-js='t37-buttons'] .btn");
  let out37 = document.querySelector("[data-js='t37-out']");
  buttons37.forEach(button => {
    button.addEventListener("click", () => {
      let groupId = button.dataset.groupId;
      let group = groupsData.groups.find(g => g.id === groupId);
      out37.textContent = "Студентов: " +group.students.length;
    });
  });


  let buttons38 = document.querySelectorAll("[data-js='t38-buttons'] .btn[data-group-id]");
  let pick38 = document.querySelector("[data-js='t38-pick']");
  let current38 = document.querySelector("[data-js='t38-current']");
  let out38 = document.querySelector("[data-js='t38-out']");
  let currentGroupId = "britsp251";
  buttons38.forEach(button => {
    button.addEventListener("click", () => {
      currentGroupId = button.dataset.groupId;
      let group = groupsData.groups.find(g => g.id === currentGroupId);
      current38.textContent = "Текущая группа: " + group.title;
    });
  });

  pick38.addEventListener("click", () => {
    let group = groupsData.groups.find(g => g.id === currentGroupId);
    let index = Math.floor(Math.random() * group.students.length);
    let student = group.students[index];

    out38.textContent = "Студент: " + student.name;
    
  });


  let buttons39 = document.querySelectorAll("[data-js='t39-buttons'] .btn");
  let title39 = document.querySelector("[data-js='t39-title']");
  let curator39 = document.querySelector("[data-js='t39-curator']");
  let list39 = document.querySelector("[data-js='t39-list']");
  buttons39.forEach(button => {
    button.addEventListener("click", () => {
      let groupId = button.dataset.groupId;
      let group = groupsData.groups.find(g => g.id === groupId);
      title39.textContent = group.title;
      curator39.textContent = "Куратор: " + group.curator;
      list39.innerHTML = "";
      group.students.forEach(student => {
        let li = document.createElement("li");
        li.textContent = student.name;
        list39.appendChild(li);
      });
    });
  });



  let buttons40 = document.querySelectorAll("[data-js='t40-buttons'] .btn");
  let count40 = document.querySelector("[data-js='t40-count']");
  let list40 = document.querySelector("[data-js='t40-list']");
  function render(groupId) {
    let group = groupsData.groups.find(g => g.id === groupId);
    count40.textContent = "Студентов: " + group.students.length;
    list40.innerHTML = "";
    group.students.forEach(student => {
      let li = document.createElement("li");
      li.textContent = student;
      list40.appendChild(li);
    });
  }
  buttons40.forEach(button => {
    button.addEventListener("click", () => {
      let groupId = button.dataset.groupId;
      render(groupId);
      buttons40.forEach(b => b.classList.remove("is-active"));
      button.classList.add("is-active");
    });
  });


  const groupsData = {
    curator: "Глазунова",
    groups: [
      {
        id: "britsp251",
        title: "БРИЦП251",
        students: [
          { name: "Абеленцев Марк" },
          { name: "Бородин Александр" },
          { name: "Казазян Арина" },
          { name: "Карпив Полина" },
          { name: "Куренков Всеволод" },
          { name: "Ли Вадим" },
          { name: "Морунов Пётр" },
          { name: "Мосоровчук Анна" },
          { name: "Нечаев Валерий" },
          { name: "Николенко Софья" },
          { name: "Новикова Полина" },
          { name: "Олейник София" },
          { name: "Саблина Мария" },
          { name: "Смирнов Илья" },
          { name: "Смирнов Макар" },
          { name: "Тищенко Глафира" },
          { name: "Эверглен Мелани" },
        ],
      },
      {
        id: "britsp252",
        title: "БРИЦП252",
        students: [
          { name: "Белов Александр" },
          { name: "Борисова Виктория" },
          { name: "Бухарина Василиса" },
          { name: "Дегай Всеволод" },
          { name: "Исаев Артём" },
          { name: "Камнев Иван" },
          { name: "Колодяжный Степан" },
          { name: "Курпаяниди Эллина" },
          { name: "Куфаев Владислав" },
          { name: "Ломсадзе Олег" },
          { name: "Никифорова Елизавета" },
          { name: "Носкова Анастасия" },
          { name: "Пилипенко Дмитрий" },
          { name: "Салмин Пётр" },
          { name: "Степанова Софья" },
          { name: "Сукоркин Мирон" },
          { name: "Шамров Данил" },
          { name: "Этука Александр" },
        ],
      },
    ],
  };
});
