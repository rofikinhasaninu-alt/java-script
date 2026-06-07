
window.addEventListener("DOMContentLoaded", () => {
    alert(" Welcome to my portfolio website!");
});

class Profile {
    constructor(name, role) {
        this.name = name;
        this.role = role;
    }
    introduce() {
        return `${this.name} - ${this.role}`;
    }
}

const myProfile = new Profile("Sa Nie", "Frontend Developer");


document.getElementById("heroName").innerText = myProfile.name;
document.getElementById("heroRole").innerText = myProfile.role;
document.getElementById("profileName").innerText = myProfile.name;
document.getElementById("profileRole").innerText = myProfile.role;


console.log("Profile introduce():", myProfile.introduce());


class User {
    constructor(name) {
        this._name = name;
    }
    get name() {
        return this._name;
    }
    set name(value) {
        this._name = value;
    }
}

const demoUser = new User("Nova");
console.log("Getter test - name:", demoUser.name); // Nova
demoUser.name = "John";
console.log("Setter test - name:", demoUser.name); // John


class Skill {
    constructor(name) {
        this.name = name;
    }
}

class ProgrammingSkill extends Skill {
    constructor(name) {
        super(name);
    }
}


const mySkill = new ProgrammingSkill("JavaScript");
console.log("Inheritance test - skill name:", mySkill.name); 


const toggleAboutBtn = document.getElementById("toggleAboutBtn");
const aboutContent = document.getElementById("aboutContent");

toggleAboutBtn.addEventListener("click", () => {
    aboutContent.classList.toggle("hidden");
    
   
    if (aboutContent.classList.contains("hidden")) {
        toggleAboutBtn.textContent = "Show";
    } else {
        toggleAboutBtn.textContent = "Hide";
    }
});


const addSkillBtn = document.getElementById("addSkillBtn");
const skillInput = document.getElementById("skillInput");
const skillList = document.getElementById("skillList");

addSkillBtn.addEventListener("click", () => {
    const newSkill = skillInput.value.trim();
    
    if (newSkill === "") {
        alert("Please enter a skill name");
        return;
    }
    
   
    const li = document.createElement("li");
    li.textContent = newSkill;

    skillList.appendChild(li);
    
    skillInput.value = "";
    
    console.log("Added new skill:", newSkill);
});


function loadPortfolioData() {
    return new Promise((resolve) => {
        console.log("Loading portfolio data...");
        setTimeout(() => {
            resolve({
                name: "Sa Nie",
                role: "Frontend Student",
                experience: "1+ years",
                location: "Phnom Penh, Cambodia"
            });
        }, 2000);
    });
}

async function getPortfolioData() {
    console.log("Fetching portfolio data with async/await...");
    const data = await loadPortfolioData();
    console.log("Portfolio data loaded:", data);
    return data;
}


getPortfolioData().then(data => {
    console.log("Final data from promise:", data);
});


const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault(); 
    
    const name = document.getElementById("contactName").value;
    const email = document.getElementById("contactEmail").value;
    const message = document.getElementById("contactMsg").value;
    
    console.log("Form submitted:", { name, email, message });
    alert(` Message Sent Successfully!\n\nThank you ${name}, I will get back to you soon.`);
    
    contactForm.reset();
});



document.getElementById("screenWidth").innerText = screen.width;
document.getElementById("screenHeight").innerText = screen.height;


document.getElementById("userAgent").innerText = navigator.userAgent;


console.log("Browser Information:");
console.log("  - Screen Width:", screen.width);
console.log("  - Screen Height:", screen.height);
console.log("  - User Agent:", navigator.userAgent);
console.log("  - Language:", navigator.language);
console.log("  - Platform:", navigator.platform);


function setCookie(name, value, days = 7) {
    const expires = new Date();
    expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
    document.cookie = `${name}=${value}; expires=${expires.toUTCString()}; path=/`;
}

function getCookie(name) {
    const cookieName = `${name}=`;
    const cookies = document.cookie.split(';');
    
    for (let i = 0; i < cookies.length; i++) {
        let cookie = cookies[i].trim();
        if (cookie.indexOf(cookieName) === 0) {
            return cookie.substring(cookieName.length, cookie.length);
        }
    }
    return null;
}

function deleteCookie(name) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}

if (!getCookie("visitor")) {
    setCookie("visitor", "Guest", 30);
    console.log("Default cookie set: visitor=Guest");
}


function updateVisitorDisplay() {
    const visitor = getCookie("visitor") || "Guest";
    document.getElementById("visitorDisplay").innerText = visitor;
}

updateVisitorDisplay();


const saveCookieBtn = document.getElementById("saveCookieBtn");
const visitorNameInput = document.getElementById("visitorName");

saveCookieBtn.addEventListener("click", () => {
    const newName = visitorNameInput.value.trim();
    
    if (newName === "") {
        alert("Please enter a name");
        return;
    }
    
    setCookie("visitor", newName, 30);
    updateVisitorDisplay();
    alert(`Cookie saved! Welcome ${newName}`);
    visitorNameInput.value = "";
    
    console.log("Cookie updated. Current cookies:", document.cookie);
});


const showCookieBtn = document.getElementById("showCookieBtn");

showCookieBtn.addEventListener("click", () => {
    const allCookies = document.cookie || "No cookies found";
    alert(` All Cookies:\n\n{allCookies}`);
    console.log("All cookies:", allCookies);
});


console.log("Current cookies:", document.cookie);

