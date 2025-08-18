import "./styles.css";

// Create header, nested nav, and nav buttons
const header = document.createElement("header");
const nav = document.createElement("nav");
const btnHome = document.createElement("button");
const btnMenu = document.createElement("button");
const btnAbout = document.createElement("button");

btnHome.textContent = "Home";
btnMenu.textContent = "Menu";
btnAbout.textContent = "About";
btnHome.classList.add("btn-nav");
btnMenu.classList.add("btn-nav");
btnAbout.classList.add("btn-nav");
btnHome.setAttribute("role", "button");
btnMenu.setAttribute("role", "button");
btnAbout.setAttribute("role", "button");

// Add header and nav to the DOM
nav.appendChild(btnHome);
nav.appendChild(btnMenu);
nav.appendChild(btnAbout);
header.appendChild(nav);
document.body.appendChild(header);

// Create #content div
const content = document.createElement("div");
content.setAttribute("id", "content");

function clearContent() {
  content.innerHTML = "";
}

// Helper - hero
function createHero(heroTitle) {
  const hero = document.createElement("div");
  const titleOverlay = document.createElement("div");
  const title = document.createElement("h1");

  hero.setAttribute("id", "hero");
  titleOverlay.classList.add("title-overlay");
  title.classList.add("title");
  title.textContent = heroTitle;

  titleOverlay.appendChild(title);
  hero.appendChild(titleOverlay);
  content.appendChild(hero);
}

const homeTab = (function () {
  function populate() {
    clearContent();
    createHero("Home");
    document.body.appendChild(content);
  }
  return { populate };
})();

const aboutTab = (function () {
  clearContent();
  const timeline = document.createElement("div");
  timeline.setAttribute("id", "timeline");

  // Helper - timeline
  function createTimelinePoint(title, content) {
    if (title && content) {
      const history = document.createElement("div");
      const timelineTitle = document.createElement("div");
      const timelineContent = document.createElement("div");

      history.classList.add("history");
      timelineTitle.classList.add("timeline-title");
      timelineContent.classList.add("timeline-content");

      timelineTitle.textContent = title;
      timelineContent.textContent = content;

      history.appendChild(timelineTitle);
      history.appendChild(timelineContent);
      timeline.appendChild(history);
    } else {
      return;
    }
  }

  function populate() {
    clearContent();
    timeline.innerHTML = "";

    createHero("About Gelatiah");

    let contentTemp = `In the back room of a candle-maker's shop on the foggy docks of
              Port Churnwell, young Gelatiah accidentally leaves a pail of
              sweetened goat's-milk beside a block of imported Alpine ice.
              Overnight, the mixture freezes into a silken custard. One taste
              and she gasps: “This is smoother than a diplomat's apology!” The
              accidental scoop becomes the first recorded serving of “Swirl's
              Silk.”`;
    createTimelinePoint("1887 – The Great Melt", contentTemp);
    contentTemp = `Gelatiah invents the hand-cranked “Cryo-Spindle 3000,” a contraption involving a repurposed music-box cylinder that plays “Greensleeves” while it churns. The patent office rejects the filing—too many gears—but street urchins adopt the tune as the unofficial ice-cream anthem."`;
    createTimelinePoint("1891 – The Patent That Wasn’t", contentTemp);

    contentTemp = `Gelatiah sails to America with a single suitcase of dry ice and a pocketful of saffron. Her booth, shaped like a baroque snow-globe, introduces Americans to saffron-pistachio gelato and earns the first-ever gold medal for “Frozen Edible Art.” Edison himself declares, “I’d trade every light bulb for another spoonful.”
`;
    createTimelinePoint("1904 – St. Louis World’s Fair", contentTemp);
    content.appendChild(timeline);
    document.body.appendChild(content);
  }
  return { populate };
})();

const menuTab = (function () {
  function populate() {
    clearContent();
    createHero("Menu");
    document.body.appendChild(content);
  }
  return { populate };
})();

// Load default tab
document.addEventListener("DOMContentLoaded", menuTab.populate);

btnHome.addEventListener("click", homeTab.populate);
btnMenu.addEventListener("click", menuTab.populate);
btnAbout.addEventListener("click", aboutTab.populate);
