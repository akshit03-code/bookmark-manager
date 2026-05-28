console.log("Js Connected");
// Containers
let bookmark = document.querySelector(".bookmarks");

// Inputs
let websiteName = document.getElementById("website-name");
let link = document.getElementById("website-url");

// Button
let add = document.getElementById("add-bookmark");

// Local Storage Array
let bookmarks = [];

// Load bookmarks from localStorage
try {
  bookmarks =
    JSON.parse(localStorage.getItem("bookmarks")) || [];
} catch {
  bookmarks = [];
}

// Show saved bookmarks after refresh
bookmarks.forEach(function(item){
  addElement(item.name, item.url, false);
});

// Add Bookmark Button
add.addEventListener("click", function () {

  // Prevent empty inputs
  if (websiteName.value === "" || link.value === "") {
    return;
  }

  addElement(websiteName.value, link.value);

});

// Function to Create Bookmark Card
function addElement(name, url, save = true) {

  // Add https automatically
  if (!url.startsWith("https://")) {
    url = "https://" + url;
  }

  // Main Card
  let div = document.createElement("div");
  div.className = "card";

  // Left Section
  let left = document.createElement("div");
  left.className = "left";

  // Right Section
  let right = document.createElement("div");
  right.className = "right";

  // Logo
  let logo = document.createElement("img");
  logo.src = `https://www.google.com/s2/favicons?domain=${url}`;

  // Text Section
  let text = document.createElement("div");
  text.className = "text";

  // Title
  let title = document.createElement("h3");
  title.innerText = name;

  // Link
  let links = document.createElement("a");

  // Cleaner URL
  links.innerText = new URL(url).hostname;

  // Actual URL
  links.href = url;

  // Open in New Tab
  links.target = "_blank";

  // Visit Button
  let visitBtn = document.createElement("button");
  visitBtn.innerText = "Visit";

  // Visit Website
  visitBtn.addEventListener("click", function () {
    window.open(url);
  });

  // Delete Button
  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";

  deleteBtn.addEventListener("click", function () {

    // Remove card
    div.remove();

    // Remove from array
    bookmarks = bookmarks.filter(function(item){
      return item.url !== url;
    });

    // Update localStorage
    localStorage.setItem(
      "bookmarks",
      JSON.stringify(bookmarks)
    );

  });

  // Append Title + Link
  text.appendChild(title);
  text.appendChild(links);

  // Append Left Section
  left.appendChild(logo);
  left.appendChild(text);

  // Append Right Section
  right.appendChild(visitBtn);
  right.appendChild(deleteBtn);

  // Append into Card
  div.appendChild(left);
  div.appendChild(right);

  // Show Card
  bookmark.appendChild(div);

  // Save to localStorage
  if (save) {

    let newBookmark = {
      name: name,
      url: url
    };

    bookmarks.push(newBookmark);

    localStorage.setItem(
      "bookmarks",
      JSON.stringify(bookmarks)
    );
  }

  // Clear Inputs
  websiteName.value = "";
  link.value = "";
}