import "./styles.css";
console.log("Working");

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
