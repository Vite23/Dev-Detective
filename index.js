// Fetch elements

const root = document.documentElement.style;
//  built-in browser API method that searches the current HTML document for an element whose id attribute matches the value provided to p
//  instead of writing document.getElementById('myElementId'),write get('myElementId')
const get = (p) => document.getElementById(`${p}`);
const url = "https://api.github.com/users/";
const noresults = get("no-results");
const btnmode = get("btn-mode");
const modetext = get("mode-text");
const modeicon = get("mode-icon");
const searchbar = document.querySelector(".searchbar-container");
const btnsubmit = get("submit");
const input = get("input");

const profilecontainer = document.querySelector(".profile-container");
const avatar = get("avatar");
const userName = get("name");
const user = get("user");
const date = get("date");
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const bio = get("bio");

const repos = get("repos");
const followers = get("followers");
const following = get("following");
const user_location = get("location");
const page = get("page");
const twitter = get("twitter");
const company = get("company");

let darkMode = false;


// Submit btn
btnsubmit.addEventListener("click", () => {
    if (input.value !== "") {  // !== strick equality check
        getUserData(url + input.value);
    }
});


function getUserData(gitUrl) {
    fetch(gitUrl)
        .then((response) => response.json())
        .then((data) => {
            console.log(data);
            updateProfile(data);
        })
        .catch((error) => {
            throw error;
        });
}

function updateProfile(data) {
    if (data.message !== "Not Found") {
        // proceed when user exists
        noresults.style.display = "none";

        // checks if data id present or not
        function checkNull(param1, param2) {
            if (param1 === "" || param1 === null) {
                param2.style.opacity = 0.5;
                param2.previousElementSibling.style.opacity = 0.5;
                return false;
            } else {
                return true;
            }
        }

        avatar.src = `${data.avatar_url}`;

        userName.innerText = data.name === null ? data.login : data.name;
        
        user.href = `${data.html_url}`;
        user.innerText = `@${data.login}`; 

        // use month arr[] to display the exact month
        segment = data.created_at.split("T").shift().split("-");
        date.innerText = `Joined ${segment[2]} ${months[segment[1] - 1]} ${segment[0]}`;

        bio.innerText = data.bio == null ? "This profile has no bio" : `${data.bio}`;

        repos.innerText = `${data.public_repos}`;
        followers.innerText = `${data.followers}`;
        following.innerText = `${data.following}`;

        user_location.innerText = checkNull(data.location, user_location) ? data.location : "Not Available";

        page.innerText = checkNull(data.blog, page) ? data.blog : "Not Available";
        page.href = checkNull(data.blog, page) ? data.blog : "#";

        twitter.innerText = checkNull(data.twitter_username, twitter) ? data.twitter_username : "Not Available";
        twitter.href = checkNull(data.twitter_username, twitter) ? `https://twitter.com/${data.twitter_username}` : "#";

        company.innerText = checkNull(data.company, company) ? data.company : "Not Available";

        searchbar.classList.toggle("active");
        profilecontainer.classList.toggle("active");
    } else {
        noresults.style.display = "block";
    }
}



// Every time you press a key inside the input field. fun is called
input.addEventListener("keydown", function (e) {
    if (e.key == "Enter") {
        if (input.value !== "") {
            getUserData(url + input.value);
        }
    }
}, false);

// Whenever the input value changes (typing, deleting, pasting)
input.addEventListener("input", function () {
    noresults.style.display = "none";
    profilecontainer.classList.remove("active");
    searchbar.classList.add("active");
});


// checks if user device has  preference for dark mode
const prefersDarkMode = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

// Check for a value for "dark-mode" in the user's localStorage
if (localStorage.getItem("dark-mode") === null) {
    // If there is no value for "dark-mode" in localStorage, check the device preference
    if (prefersDarkMode) {
        // If the device preference is for dark mode, apply dark mode properties
        darkModeProperties();
    } else {
        // If the device preference is not for dark mode, apply light mode properties
        lightModeProperties();
    }
} else {
    // If there is a value for "dark-mode" in localStorage, use that value instead of device preference
    if (localStorage.getItem("dark-mode") === "true") {
        // If the value is "true", apply dark mode properties
        darkModeProperties();
    } else {
        // If the value is not "true", apply light mode properties
        lightModeProperties();
    }
}



// theme Btn
btnmode.addEventListener("click", () => {
    if (darkMode == false) {
        darkModeProperties();
    }
    else {
        lightModeProperties();
    }
})

function darkModeProperties() {
    root.setProperty("--lm-bg", "#141D2F");
    root.setProperty("--lm-bg-content", "#1E2A47");
    root.setProperty("--lm-text", "white");
    root.setProperty("--lm-text-alt", "white");
    root.setProperty("--lm-shadow-xl", "rgba(70,88,109,0.15)");
    modetext.innerText = "LIGHT";
    modeicon.src = "sun-icon.svg";
    root.setProperty("--lm-icon-bg", "brightness(1000%)");
    darkMode = true;
    localStorage.setItem("dark-mode", true);
}

function lightModeProperties() {
    root.setProperty("--lm-bg", "#F6F8FF");
    root.setProperty("--lm-bg-content", "#FEFEFE");
    root.setProperty("--lm-text", "#4B6A9B");
    root.setProperty("--lm-text-alt", "#2B3442");
    root.setProperty("--lm-shadow-xl", "rgba(70, 88, 109, 0.25)");
    modetext.innerText = "DARK";
    modeicon.src = "moon-icon.svg";
    root.setProperty("--lm-icon-bg", "brightness(100%)");
    darkMode = false;
    localStorage.setItem("dark-mode", false);
}

profilecontainer.classList.toggle("active");
searchbar.classList.toggle("active");
getUserData(url + "Vite23");