// document.addEventListener("DOMContentLoaded", () => {
//   // Ждём полной загрузки изображений (чтобы анимация не "скачила")
//   window.addEventListener("load", () => {
//     const tl = gsap.timeline({
//       repeat: -1,
//       repeatDelay: 2,
//       defaults: { ease: "power2.out" }
//     });

//     // 1. Логотип: сверху вниз
//     tl.from(".logo", {
//       y: -50,
//       opacity: 0,
//       duration: 1.2
//     });

//     // 2. Магия: плавное появление + лёгкое поднятие
//     tl.from(".magic", {
//       y: 30,
//       scale: 0.9,
//       opacity: 0,
//       duration: 1.4,
//       ease: "elastic.out(1, 0.3)"
//     }, "-=0.6");

//     // 3. Заголовок: снизу вверх
//     tl.from(".title", {
//       y: 30,
//       opacity: 0,
//       duration: 1
//     }, "-=0.4");

//     // 4. Блок информации: появляется как единый блок
//     tl.from(".inform-block", {
//       y: 20,
//       opacity: 0,
//       duration: 0.8
//     }, "-=0.8");

//     // 5. Элементы внутри блока — по очереди (stagger)
//     tl.from(".inform-block img", {
//       y: 15,
//       opacity: 0,
//       duration: 0.6,
//       stagger: 0.15
//     }, "-=0.2");

//     // Пауза перед повтором
//     tl.to({}, { duration: 4 });
//   });
// });

document.addEventListener("DOMContentLoaded", () => {
  window.addEventListener("load", () => {
    const tl = gsap.timeline({
      repeat: -1,
      repeatDelay: 0.5, // небольшая пауза перед новым циклом
      defaults: { ease: "power2.out" },
      onRepeat: () => {
        // Сбрасываем всё перед новым циклом
        gsap.set(".logo", { y: -50, opacity: 0 });
        gsap.set(".magic", { scale: 0.9, y: 30, opacity: 0 });
        gsap.set(".title", { y: 30, opacity: 0 });
        gsap.set(".inform-block", { y: 20, opacity: 0 });
        gsap.set(".inform-block img", { y: 15, opacity: 0 });
      }
    });

    // 1. Логотип: появляется за 1.2с
    tl.from(".logo", {
      y: -50,
      opacity: 0,
      duration: 1.2
    });

    // 2. Магия: появляется + **постепенно приближается**
    tl.fromTo(
      ".magic",
      { y: 30, scale: 0.9, opacity: 0 },
      { y: 0, scale: 1.2, opacity: 1, duration: 3 },
      "-=0.6"
    );

    // 3. Заголовок: появляется во время роста магии
    tl.from(".title", {
      y: 40,
      opacity: 0,
      duration: 1
    }, "<");

    // 4. Блок информации
    tl.from(".inform-block", {
      y: 20,
      opacity: 0,
      duration: 0.8
    }, "-=1.5");

    // 5. Элементы внутри блока
    tl.from(".inform-block img", {
      y: 15,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15
    }, "-=0.9");

    // 6. Пауза перед сбросом и новым циклом
    tl.to({}, { duration: 5 }); // 1 сек — "дыхание"
  });
});



