/* navigation toggle on mobile size */
document.querySelector(`.menu-btn`).addEventListener(`click`, () => {
  event.target.classList.toggle(`menu-clicked`);
  document.querySelector(`nav`).classList.toggle(`open-nav`);
});
/* scroll direction tracker */

const scrollObserver = new IntersectionObserver((entires) => {
  entires.forEach((e) => {
    if (e.isIntersecting) {
      const current = e.target.id;
      const links = document.querySelectorAll(`.link-con li a`);
      links.forEach((e) => {
        e.id = ``;
      });
      try {
        document.querySelector(`.link-con .li-${current} a`).id =
          `current-page`;
      } catch (error) {}
    }
  });
});
document.querySelectorAll(`.section`).forEach((sec) => {
  scrollObserver.observe(sec);
});

const right_Slide_Observer = new IntersectionObserver(
  (entires) => {
    entires.forEach((e) => {
      if (e.isIntersecting) {
        e.target.style.animation = `right_slide 2s 1`;
        right_Slide_Observer.unobserve(e.target);
      }
    });
  },
  {
    threshold: 0.21,
  },
);

const left_Slide_Observer = new IntersectionObserver(
  (entires) => {
    entires.forEach((e) => {
      if (e.isIntersecting) {
        e.target.style.animation = `left_slide 2s 1`;
        right_Slide_Observer.unobserve(e.target);
      }
    });
  },
  {
    threshold: 0.21,
  },
);

const down_Slide_Observer = new IntersectionObserver(
  (entires) => {
    entires.forEach((e) => {
      if (e.isIntersecting) {
        e.target.style.animation = `down_slide 2s 1`;
        right_Slide_Observer.unobserve(e.target);
      }
    });
  },
  {
    threshold: 0.21,
  },
);

const about_img = document.querySelector(`.about-img .img-con`),
  about_content = document.querySelector(`.about-content`),
  ser_cards_even = document.querySelectorAll(`.ser-card:nth-child(even)`),
  ser_cards_odd = document.querySelectorAll(`.ser-card:nth-child(odd)`),
  why_content = document.querySelector(`.why-content`),
  why_img = document.querySelector(`.why-img span`),
  fou_cards_even = document.querySelectorAll(`.fou-card:nth-child(even)`),
  fou_cards_odd = document.querySelectorAll(`.fou-card:nth-child(odd)`),
  por_cards_even = document.querySelectorAll(`.por-card:nth-child(even)`),
  por_cards_odd = document.querySelectorAll(`.por-card:nth-child(odd)`);

const left_sliders = [about_img, why_content];
const right_sliders = [about_content, why_img];

left_sliders.forEach((e) => {
  left_Slide_Observer.observe(e);
});

right_sliders.forEach((e) => {
  right_Slide_Observer.observe(e);
});

ser_cards_even.forEach((ser_even) => {
  left_Slide_Observer.observe(ser_even);
});

ser_cards_odd.forEach((ser_odd) => {
  right_Slide_Observer.observe(ser_odd);
});

fou_cards_even.forEach((fou_even) => {
  left_Slide_Observer.observe(fou_even);
});

fou_cards_odd.forEach((fou_odd) => {
  right_Slide_Observer.observe(fou_odd);
});

por_cards_even.forEach((por_even) => {
  left_Slide_Observer.observe(por_even);
});

por_cards_odd.forEach((por_odd) => {
  right_Slide_Observer.observe(por_odd);
});

const form = document.getElementById(`form`);
console.log(form);
form.addEventListener(`submit`, (e) => {
  e.preventDefault();
});

(function () {
  emailjs.init({
    publicKey: "ZIEe9942KSfwXSM8J",
  });
})();

document.querySelector(`.submit-btn`).addEventListener(`click`, (e) => {
  const alerts = document.querySelectorAll(`.alert`),
        sent_alert = document.querySelector(`.sent-alert`),
        fail_alert = document.querySelector(`.fail-alert`);
  console.log(sent_alert);
  const template_data = {
    fullname: form.querySelector(`#fullname`).value,
    email: form.querySelector(`#email`).value,
    phone: form.querySelector(`#phone`).value,
    select: form.querySelector(`#select`).value,
    message: form.querySelector(`#message`).value,
  };
  emailjs.send("beza@1667", "contact_template", template_data).then(() => {
    alert(`***form successfuly deliver to us***`)
    window.location.reload();
    }).catch((err) => {
    alert(`***we could't sent your contact***`);
  });
});
