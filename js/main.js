const btn = document.querySelector(".btn1");
const body = document.querySelector("body");
const section = document.querySelector(".sectionTwo");
const form = document.querySelector("form");
const input = document.querySelector("input");

const icon = document.querySelector(".btn1");

icon.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    icon.innerHTML = 'LIGHT <i class="fa-solid fa-sun"></i>';
  } else {
    icon.innerHTML = 'DARK <i class="fa-solid fa-moon"></i>';
  }
});

const apiLink = "https://api.github.com/users/Mirmahmudov";

btn.addEventListener("click", () => {
  body.classList.toggle("active");
});

const getData = async (link) => {
  const req = await fetch(link);
  const data = await req.json();
  writeData(data);
};

getData(apiLink);
const writeData = (info) => {
  section.innerHTML = "";
  section.innerHTML += ` <div class="container">
          <div class="images">
            <img src="${info?.avatar_url}" alt="" />
          </div>

          <div class="info">
            <div class="row">
              <div class="profile">
                <h2>${info?.name}</h2>
                <h4>@${info?.login}</h4>
                <p>${info?.bio}</p>
              </div>
              <div class="date">
                <h3>${info?.created_at.slice(0, 13)}...</h3>
              </div>
            </div>

            <div class="accaunt">
              <div class="Followers">
                <h2>Repos</h2>
                <span>${info?.public_repos}</span>
              </div>
              <div class="Followers">
                <h2>Followers</h2>
                <span>${info?.followers}</span>
              </div>
              <div class="Followers">
                <h2>Following</h2>
                <span>${info?.following}</span>
              </div>
            </div>
            <div class="locationLink">
              <div class="block">
                <i class="fa-solid fa-location-dot"></i>
                <span>${info?.location}</span>
              </div>
              <div class="block">
                <i class="fa-brands fa-twitter"></i>
                <span>${info.twitter_username}</span>
              </div>
              <div class="block">
                <i class="fa-solid fa-code"></i>
                <span>${info?.url.slice(0, 18)}</span>
              </div>
              <div class="block">
                <i class="fa-solid fa-building"></i>
                <span>@${info?.company}</span>
              </div>
            </div>
          </div>
        </div>`;
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  getData(`https://api.github.com/users/${input.value}`);
});
