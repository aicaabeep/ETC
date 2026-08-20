/* =========================================
   ELECTRON TRANSPORT CHAIN
   INTERACTIVE SCRIPT
========================================= */


/* =========================================
   INFORMATION
========================================= */

const info = {

  complex1: {

    icon: "I",

    title: "Complex I — NADH Dehydrogenase",

    text:
      "Complex I accepts high-energy electrons from NADH " +
      "and transfers them to coenzyme Q. Energy released " +
      "during electron transfer is used to pump H⁺ from " +
      "the matrix into the intermembrane space.",

    details: [
      "NADH donates 2 electrons.",
      "Electrons are transferred to CoQ.",
      "Complex I pumps about 4 H⁺ per NADH pair."
    ]

  },


  complex2: {

    icon: "II",

    title: "Complex II — Succinate Dehydrogenase",

    text:
      "Complex II connects the citric acid cycle to the ETC. " +
      "It transfers electrons from FADH₂ to coenzyme Q. " +
      "Unlike Complex I, Complex II does not pump protons.",

    details: [
      "FADH₂ donates electrons here.",
      "Electrons are passed to CoQ.",
      "Complex II does not pump H⁺."
    ]

  },


  coq: {

    icon: "Q",

    title: "Coenzyme Q — Ubiquinone",

    text:
      "Coenzyme Q is a mobile, lipid-soluble electron carrier " +
      "inside the inner mitochondrial membrane. It carries " +
      "electrons from Complex I or Complex II to Complex III.",

    details: [
      "Accepts electrons from Complex I and II.",
      "Moves within the inner mitochondrial membrane.",
      "Delivers electrons to Complex III."
    ]

  },


  complex3: {

    icon: "III",

    title: "Complex III — Cytochrome bc₁",

    text:
      "Complex III transfers electrons from reduced CoQ to " +
      "cytochrome c. The energy associated with electron " +
      "transfer contributes to building the proton gradient.",

    details: [
      "Receives electrons from QH₂.",
      "Transfers electrons to cytochrome c.",
      "Pumps protons into the intermembrane space."
    ]

  },


  cytc: {

    icon: "c",

    title: "Cytochrome c",

    text:
      "Cytochrome c is a small mobile protein associated with " +
      "the outer surface of the inner mitochondrial membrane. " +
      "It carries electrons one at a time from Complex III to IV.",

    details: [
      "Carries one electron at a time.",
      "Moves along the membrane surface.",
      "Delivers electrons to Complex IV."
    ]

  },


  complex4: {

    icon: "IV",

    title: "Complex IV — Cytochrome c Oxidase",

    text:
      "Complex IV is the final electron-transfer complex. " +
      "It accepts electrons from cytochrome c and transfers " +
      "them to oxygen, the final electron acceptor.",

    details: [
      "Accepts electrons from cytochrome c.",
      "Pumps H⁺ across the membrane.",
      "O₂ combines with electrons and H⁺ to form H₂O."
    ]

  },


  atp: {

    icon: "ATP",

    title: "ATP Synthase",

    text:
      "ATP synthase uses the energy stored in the proton gradient. " +
      "H⁺ flows back into the matrix through ATP synthase, " +
      "driving the phosphorylation of ADP to ATP.",

    details: [
      "H⁺ flows down its electrochemical gradient.",
      "Proton flow drives rotation of the enzyme.",
      "ADP + Pi → ATP."
    ]

  },


  nadh: {

    icon: "N",

    title: "NADH — Electron Donor",

    text:
      "NADH carries high-energy electrons generated during " +
      "earlier stages of cellular respiration. It donates " +
      "these electrons to Complex I.",

    details: [
      "NADH enters at Complex I.",
      "Its electrons support greater proton pumping.",
      "Its electrons ultimately contribute to ATP production."
    ]

  },


  fadh: {

    icon: "F",

    title: "FADH₂ — Electron Donor",

    text:
      "FADH₂ carries high-energy electrons into the ETC at " +
      "Complex II. Because Complex I is bypassed, fewer " +
      "protons are pumped compared with NADH.",

    details: [
      "FADH₂ enters at Complex II.",
      "It bypasses Complex I.",
      "It produces less ATP per molecule than NADH."
    ]

  },


  oxygen: {

    icon: "O₂",

    title: "Oxygen — Final Electron Acceptor",

    text:
      "Oxygen accepts electrons at the end of the ETC. " +
      "It combines with electrons and protons to form water, " +
      "allowing the electron transport chain to continue.",

    details: [
      "Oxygen acts at Complex IV.",
      "It is the final electron acceptor.",
      "The reduction of oxygen produces H₂O."
    ]

  }

};


/* =========================================
   ELEMENTS
========================================= */

const infoTitle =
  document.getElementById("infoTitle");

const infoText =
  document.getElementById("infoText");

const infoDetails =
  document.getElementById("infoDetails");

const infoIcon =
  document.getElementById("infoIcon");

const nodes =
  document.querySelectorAll("[data-node]");

const diagram =
  document.getElementById("diagram");

const atpOutput =
  document.getElementById("atpOutput");

const water =
  document.getElementById("water");

const modal =
  document.getElementById("modal");

const runButton =
  document.getElementById("runBtn");

const turbine =
  document.querySelector(".turbine");


/* =========================================
   SHOW INFORMATION
========================================= */

function showInfo(key) {

  const selected =
    info[key];

  if (!selected) {
    return;
  }


  infoIcon.textContent =
    selected.icon;


  infoTitle.textContent =
    selected.title;


  infoText.textContent =
    selected.text;


  infoDetails.innerHTML =
    selected.details
      .map((item, index) => {

        return `

          <div class="detail">

            <span>
              0${index + 1}
            </span>

            <p>
              ${item}
            </p>

          </div>

        `;

      })
      .join("");


  nodes.forEach(node => {

    node.classList.toggle(
      "active",
      node.dataset.node === key
    );

  });

}


/* =========================================
   CLICKABLE NODES
========================================= */

nodes.forEach(node => {

  node.addEventListener(
    "click",
    () => {

      showInfo(
        node.dataset.node
      );

    }
  );

});


/* =========================================
   CREATE PROTONS
========================================= */

function createProtons() {

  const holder =
    document.getElementById("protons");


  holder.innerHTML =
    "";


  for (
    let i = 0;
    i < 28;
    i++
  ) {

    const proton =
      document.createElement("i");


    proton.className =
      "proton";


    proton.style.left =
      Math.random() * 96 + "%";


    proton.style.top =
      Math.random() * 70 + "%";


    proton.style.animationDelay =
      Math.random() * 2 + "s";


    holder.appendChild(
      proton
    );

  }

}


createProtons();


/* =========================================
   DELAY
========================================= */

function sleep(ms) {

  return new Promise(
    resolve =>
      setTimeout(
        resolve,
        ms
      )
  );

}


/* =========================================
   RUN ETC
========================================= */

async function runETC() {

  runButton.disabled =
    true;


  runButton.innerHTML =
    "<span>●</span> ETC running...";


  /* RESET */

  nodes.forEach(node => {

    node.classList.remove(
      "active"
    );

  });


  diagram.classList.remove(
    "electron-flow"
  );


  diagram.classList.remove(
    "proton-flow"
  );


  atpOutput.classList.remove(
    "show"
  );


  water.classList.remove(
    "show"
  );


  turbine.style.animationPlayState =
    "paused";


  /* NADH */

  showInfo("nadh");

  await sleep(850);


  /* COMPLEX I */

  showInfo("complex1");

  await sleep(850);


  /* CoQ */

  showInfo("coq");

  await sleep(850);


  /* COMPLEX III */

  showInfo("complex3");

  await sleep(850);


  /* CYTOCHROME C */

  showInfo("cytc");

  await sleep(850);


  /* COMPLEX IV */

  showInfo("complex4");

  await sleep(850);


  /* OXYGEN */

  showInfo("oxygen");

  await sleep(850);


  /* ELECTRON FLOW */

  diagram.classList.add(
    "electron-flow"
  );


  await sleep(2700);


  /* PROTON GRADIENT */

  diagram.classList.add(
    "proton-flow"
  );


  await sleep(800);


  /* ATP SYNTHASE */

  turbine.style.animationPlayState =
    "running";


  showInfo("atp");


  await sleep(1500);


  /* ATP */

  atpOutput.classList.add(
    "show"
  );


  /* WATER */

  water.classList.add(
    "show"
  );


  await sleep(1000);


  /* COMPLETE */

  modal.classList.add(
    "show"
  );


  modal.setAttribute(
    "aria-hidden",
    "false"
  );


  runButton.disabled =
    false;


  runButton.innerHTML =
    "<span>▶</span> Run the ETC";

}


/* =========================================
   RUN BUTTON
========================================= */

runButton.addEventListener(
  "click",
  runETC
);


/* =========================================
   RUN AGAIN
========================================= */

document
  .getElementById("runAgain")
  .addEventListener(
    "click",
    () => {

      modal.classList.remove(
        "show"
      );

      modal.setAttribute(
        "aria-hidden",
        "true"
      );

      runETC();

    }
  );


/* =========================================
   CLOSE MODAL
========================================= */

document
  .getElementById("modalClose")
  .addEventListener(
    "click",
    () => {

      modal.classList.remove(
        "show"
      );

      modal.setAttribute(
        "aria-hidden",
        "true"
      );

    }
  );


/* =========================================
   CLICK OUTSIDE MODAL
========================================= */

document
  .querySelector(".modal-backdrop")
  .addEventListener(
    "click",
    () => {

      modal.classList.remove(
        "show"
      );

      modal.setAttribute(
        "aria-hidden",
        "true"
      );

    }
  );


/* =========================================
   RESET
========================================= */

document
  .getElementById("resetBtn")
  .addEventListener(
    "click",
    () => {

      nodes.forEach(node => {

        node.classList.remove(
          "active"
        );

      });


      diagram.classList.remove(
        "electron-flow"
      );


      diagram.classList.remove(
        "proton-flow"
      );


      atpOutput.classList.remove(
        "show"
      );


      water.classList.remove(
        "show"
      );


      turbine.style.animationPlayState =
        "paused";


      infoIcon.textContent =
        "?";


      infoTitle.textContent =
        "Start exploring";


      infoText.textContent =
        "Click any complex, carrier, molecule, " +
        "or ATP synthase in the diagram. The panel " +
        "will explain what it does and why it matters.";


      infoDetails.innerHTML = `

        <div class="detail">

          <span>
            01
          </span>

          <p>
            Electrons move through membrane
            protein complexes.
          </p>

        </div>


        <div class="detail">

          <span>
            02
          </span>

          <p>
            Complexes I, III, and IV pump H⁺
            into the intermembrane space.
          </p>

        </div>


        <div class="detail">

          <span>
            03
          </span>

          <p>
            ATP synthase uses H⁺ flow to
            phosphorylate ADP.
          </p>

        </div>

      `;


      createProtons();

    }
  );