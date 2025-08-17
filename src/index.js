import "./styles.css";
console.log("Working");

// Create header, nested nav, and nav buttons
const header = document.createElement("header");
const nav = document.createElement("nav");
const btnHome = document.createElement("button");
const btnMenu = document.createElement("button");
const btnAbout = document.createElement("button");
const timeline = document.createElement("div");

btnHome.textContent = "Home";
btnMenu.textContent = "Menu";
btnAbout.textContent = "About";
btnHome.classList.add("btn-nav");
btnMenu.classList.add("btn-nav");
btnAbout.classList.add("btn-nav");
timeline.setAttribute("id", "timeline");

// Add header and nav to the DOM
nav.appendChild(btnHome);
nav.appendChild(btnMenu);
nav.appendChild(btnAbout);
header.appendChild(nav);
document.body.appendChild(header);

// Create #content div
const content = document.createElement("div");
content.setAttribute("id", "content");
document.body.appendChild(content);

// Helper - hero
const createHero = (function () {
  const hero = document.createElement("div");
  const titleOverlay = document.createElement("div");
  const title = document.createElement("h1");

  hero.setAttribute("id", "hero");
  titleOverlay.classList.add("title-overlay");
  title.classList.add("title");
  title.textContent = "Welcome to Gelatiah";

  titleOverlay.appendChild(title);
  hero.appendChild(titleOverlay);
  content.appendChild(hero);
})();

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

// Populate home page
const home = (function () {
  console.log("Here");

  // Populate History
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

  content.appendChild(timeline);
})();
