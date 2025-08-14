// Get elements
var timeline = document.getElementById("timeline");
var modal = document.getElementById("modal");
var closeBtn = document.getElementById("closeBtn");

// Modal content elements
var modalTitle = document.getElementById("modal-title");
var modalYear = document.getElementById("modal-year");
var modalImg = document.getElementById("modal-img");
var modalDesc = document.getElementById("modal-desc");
var modalCat = document.getElementById("modal-cat");

// Fetch events
fetch("data/events.json")
  .then(function(response) {
    return response.json();
  })
  .then(function(events) {
    events.forEach(function(ev, index) {
      var div = document.createElement("div");
      div.className = "event-marker";
      div.innerHTML = "<img src='" + ev.imageURL + "'><h3>" + ev.year + "</h3><p>" + ev.title + "</p>";

      // Click handler for modal
      div.addEventListener("click", function() {
        modalTitle.textContent = ev.title;
        modalYear.textContent = "Year: " + ev.year;
        modalImg.src = ev.imageURL;
        modalDesc.textContent = ev.description;
        modalCat.textContent = "Category: " + ev.category;
        modal.style.display = "block";
      });

      timeline.appendChild(div);
    });
  })
  .catch(function(error) {
    console.log("Error loading events:", error);
  });

// Close modal
closeBtn.addEventListener("click", function() {
  modal.style.display = "none";
});

// Close modal when clicking outside content
window.addEventListener("click", function(e) {
  if (e.target == modal) {
    modal.style.display = "none";
  }
});
