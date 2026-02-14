const enterBtn = document.getElementById("enterBtn");
const cardsSection = document.getElementById("cards");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");
const finalBtn = document.getElementById("finalBtn");

let openedCards = new Set();

// enter button
enterBtn.addEventListener("click", () => {
  document.querySelector(".landing").classList.add("hidden");
  cardsSection.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});


// card clicks
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    const type = card.dataset.modal;
    openedCards.add(type);
    openModal(type);

    if (openedCards.size === 5) {
      finalBtn.classList.remove("hidden");
    }
  });
});

// open modal
function openModal(type) {
  modal.classList.remove("hidden");
  document.body.classList.add("modal-open");
  modalBody.innerHTML = "";



  // RESET content every time
  modalBody.innerHTML = "";


  if (type === "flowers") {
    modalBody.innerHTML = `
<img src="hamster.png"
     alt="hamster with flowers"
     style="width:100%; border-radius:16px; margin:20px 0 18px 0; pointer-events:auto;">
     <p>
        i wish i could give you real flowers right now.<br>
        so i drew these instead.
      </p>
      <p>
        they’re yours.<br>
        you can keep them forever.
      </p>
    `;
  }

  if (type === "feeling") {
  modalBody.innerHTML = `
    <p>
      I just wanna say thank you.<br>
      For choosing to spend this valentine with me.<br>
      For being here.<br>
      or letting me have this day with you.<br><br>

      It really means a lot to me.<br>
      More than i probably say.<br>
      I don’t take it lightly at all.<br>
      Im just really grateful its you.
    </p>
  `;
}


if (type === "music") {
  modalBody.innerHTML = `
    <iframe
      style="border-radius:12px"
      src="https://open.spotify.com/embed/track/6cx5CvFhqN19efStehJqoW"
      width="100%"
      height="152"
      frameborder="0"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy">
    </iframe>
  `;
}



  if (type === "comfort") {
  modalBody.innerHTML = `
    <p>
      To My Esposa❤️<br><br>
      I know sometimes you worry about your age, about being older than me, and about whether you’re really the person i want. Thats why i want you to hear this without doubting it. None of that makes me love you less, not even a little. I didn’t choose you by accident and i didn’t choose some idea of you. I chose you ALL of you. I wanr you exactly as you are right now.<br><br>
      Your age isn’t something i look past or forget abt. It’s part of you and i love you for it. The way you think, the way you feel, the way you care I want it all. For me you already are the person i want. Im here because of who you are not because of anything else.<br><br>
      When your mind tells you you’re not enough, or not right for me i need you to remember this. Im still here. Im choosing you and im not confused about that. Youre safe with me. I love you very very much.
    </p>
  `;
}

  if (type === "about") {
  modalBody.innerHTML = `
    <p>
      I really love how kind and caring you are, the way you always try to cheer me up when something is wrong and how you worry about the people i love says so much about who you are. I love your voice so much it makes me feel happy, safe and just hearing you talk already makes my day better. i love how hard you try, how strong you are even after everything you’ve been through and how you never gave up on yourself. i love the way you laugh, the way you get a little jealous sometimes, and how you show me that i matter to you. You make me feel loved, safe, and wanted and that means more to me than anything
    </p>
  `;
}


}


// close modal
closeModal.addEventListener("click", () => {
  modal.classList.add("hidden");
  document.body.classList.remove("modal-open");
});


modalBody.addEventListener("click", (e) => {
  e.stopPropagation();
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
    document.body.classList.remove("modal-open");
  }
});


finalBtn.addEventListener("click", () => {
  // close modal if it’s open
  modal.classList.add("hidden");

  // switch pages
  cardsSection.classList.add("hidden");
  document.getElementById("final").classList.remove("hidden");

  // scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
});

