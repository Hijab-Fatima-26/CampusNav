
// Getting the topic links and sections

let links = document.querySelectorAll(".topic-link");
let sections = document.querySelectorAll(".topic-section");


// Function to show the selected topic
function showTopic(topicName) {
    //loops through every section on page
    sections.forEach(function(section) {

        if (section.id === topicName) {
            section.style.display = "block";
        }
        else {
            section.style.display = "none";
        }

    });


    links.forEach(function(link) {
        //if not then js ignores it without error
        link.classList.remove("active");

        if (link.getAttribute("data-topic") === topicName) {
            //attaches the .active class
            link.classList.add("active");
        }

    });

}

// When a topic is clicked
links.forEach(function(link) {
    link.addEventListener("click", function() {

        let topicName = link.getAttribute("data-topic");
        showTopic(topicName);

    });

});

// Open the topic selected from the explore page
//it acceses everything after the hash symbol formt he webpage
let selectedTopic = window.location.hash.substring(1);

if (selectedTopic === "") {
    selectedTopic = "wifi";
}

showTopic(selectedTopic);
