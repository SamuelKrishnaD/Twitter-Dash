"use strict";

console.log("script connected");

const leftGrid = document.getElementById("left-grid");

async function getData(page, search) {
  console.log(page, search);

  const limit = 10;
  const skip = (page - 1) * limit;

  let apiUrl = `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;
  if (search) {
    apiUrl = `https://dummyjson.com/users/search?q=${search}&limit=${limit}`;
  }

  const response = await fetch(apiUrl);
  const data = await response.json();
  const users = data.users;
  console.log(data);

  leftGrid.innerHTML = "";
  for (let i = 0; i < users.length; i++) {
    const currentUsers = users[i];
    // let genderfilename = `male.webp`
    // if(currentUsers.gender === 'female'){
    //   genderfilename = 'female.png'
    // } Kalau mau pake if
    leftGrid.innerHTML += `<div class="profile" id="${currentUsers.id}">
      <div class="information">
        <div class="profile-image">
          <img src="${currentUsers.image}" alt="" />
        </div>
        <div class="username">
          <div>
            <p class="name">${currentUsers.firstName} ${
      currentUsers.lastName
    }</p>
            <p>${currentUsers.email}</p>
          </div>
        </div>
        <div class="gender">
          <img src="./assets/img/${
            currentUsers.gender === "male" ? "male.webp" : "female.png"
          }" alt="" />
        </div>
      </div>
      <div class="arrow">
        <span class="material-symbols-outlined"> chevron_right </span>
      </div>
    </div>`;
  }
  for (let i = 0; i < users.length; i++) {
    const currentUsers = users[i];
    console.log(document.getElementById(currentUsers.id));
    document
      .getElementById(currentUsers.id)
      .addEventListener("click", function () {
        userDetails(currentUsers);
        console.log(currentUsers);
      });
  }

  document.getElementById("result").innerHTML = `
  <p>Showing ${skip + 1} - ${page * limit}</p>
  <p>from ${data.total} result</p>
  `;
}

const rightGrid = document.getElementById("right-grid");

async function userDetails(currentUsers) {
  let apiUrl = `https://dummyjson.com/users/${currentUsers.id}/posts`;
  const response = await fetch(apiUrl);
  const data = await response.json();
  console.log(data);

  let post = "";

  for (let i = 0; i < data.posts.length; i++) {
    const userPost = data.posts[i];
    let tags = ``;
    for (let j = 0; j < userPost.tags.length; j++) {
      console.log(userPost.tags[j]);
      tags += `<button>${userPost.tags[j]}</button>`;
    }
    post += `<div class="user-post">
  <div class="post-content">
    <h1>${userPost.title}</h1>
    <p>
      ${userPost.body}
    </p>
    <div class="post-tag">
    ${tags}
    </div>
  </div>
</div>`;
  }

  rightGrid.innerHTML = `<div class="detail-active">
    <div class="detail-profile">
      <div class="detail-user">
        <div class="detail-img">
          <img src="${currentUsers.image}" alt="" />
        </div>
        <div class="detail-username">
          <p class="detail-name">${currentUsers.firstName} ${
    currentUsers.lastName
  }</p>
          <p>${currentUsers.email}</p>
        </div>
        <div class="detail-gender">
          <img src="./assets/img/${
            currentUsers.gender === "male" ? "male.webp" : "female.png"
          }" alt="" />
        </div>
      </div>
      <div class="detail-information">
        <div class="detail-information1">
          <div class="left-information">
            <p>Education</p>
            <p class="information-text">${currentUsers.university}</p>
          </div>
          <div class="right-information">
            <p>Address</p>
            <p class="information-text">
              ${currentUsers.address.address}
            </p>
          </div>
        </div>
        <div class="detail-information2">
          <div class="left-information">
            <p>Occupation</p>
            <p class="information-text">${currentUsers.company.title}</p>
          </div>
          <div class="right-information">
            <p>Company</p>
            <p class="information-text">${currentUsers.company.name}</p>
          </div>
        </div>
      </div>
    </div>
    <div class="detail-post">
      <div class="post-title">
        <h1>User's Post</h1>
      </div>
    ${post}
    </div>
  </div>`;
}

let currentPage = 1;
getData(currentPage);

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

// Next Prev Btn
nextBtn.addEventListener("click", function () {
  currentPage++;
  getData(currentPage);
});

prevBtn.addEventListener("click", function () {
  currentPage--;
  getData(currentPage);
});

const searchInput = document.getElementById("search");
searchInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    console.log(searchInput, searchInput.value);
    getData(currentPage, searchInput.value);
  }
});
