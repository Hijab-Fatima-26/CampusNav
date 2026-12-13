// Storing FAQ questions 
let faqs = [
    {
        category: "Getting Started",
        question: "What should I do if I cannot find my classroom at FAST?",
        answer: "Check your timetable and campus map first. If you are still confused, ask a fellow or a faculty member."
    },
    {
        category: "Getting Started",
        question: "Where can I find updates about university announcements?",
        answer: "Regularly check your FAST NUCES email for announcements, notices and important updates."
    },
    {
        category: "Academic Issues",
        question: "What should I do if I have a problem with my course registration?",
        answer: "Contact your Central Academic Office or Sir Amir Rehman (amir.rehman@nu.edu.pk) and explain the issue. Make sure to check the official registration instructions and deadlines."
    },
    {
        category: "Academic Issues",
        question: "What should I do if my attendance is marked incorrectly?",
        answer: "Contact your course instructor as soon as possible and explain the issue. Mention the relevant course, class date and portal screenshot so it can be checked."
    },
    {
        category: "Academic Issues",
        question: "Where can I find course material and lecture updates?",
        answer: "Check your relevant courses GCR for updates. Instructors use it to share lecture material, assignments, announcements and other course information."
    },
    {
        category: "Campus Life",
        question: "How can I become part of FAST societies and student activities?",
        answer: "Look out for society recruitment announcements, university events and official student activity pages. These are opportunities to explore your interests and meet other students."
    },
    {
        category: "Campus Life",
        question: "What should I do if I lose something on campus?",
        answer: "Contact the Central Academic office or send your query to the admin of FAST lost and found group. Provide proper description of the item you lost."
    },
    {
        category: "Student Support",
        question: "Who should I contact if I am struggling with a course?",
        answer: "You can approach your course instructor, teaching assistants or other seniors. You can also ask classmates about study groups or peer-learning opportunities."
    },
    {
        category: "Student Support",
        question: "Where can I report a problem with a classroom or campus facility?",
        answer: "Report the issue to the Central Academic office. Include the location and a brief explanation of the problem."
    }
];

let faqList = document.getElementById("faqList");
let searchInput = document.getElementById("faqSearch");
let filterButtons = document.querySelectorAll(".faq-filter");
let noResults = document.getElementById("noResults");
let selectedCategory = "All";


// Function to display FAQs
function displayFAQs() {

    faqList.innerHTML = "";

    let searchText = searchInput.value.toLowerCase();
    let found = 0;

    for (let i = 0; i < faqs.length; i++) {

        let question = faqs[i].question.toLowerCase();
        let answer = faqs[i].answer.toLowerCase();

        if ((selectedCategory === "All" ||
            faqs[i].category === selectedCategory) &&
            (question.includes(searchText) ||
            answer.includes(searchText))) {
        //create a new element here in memory
            let faqItem = document.createElement("div");
            faqItem.className = "faq-item";
        //again rneders content from hte html files
            faqItem.innerHTML =
                "<button class='faq-question'>" +
                faqs[i].question +
                "</button>" + "<div class='faq-answer'>" + faqs[i].answer + "</div>";

            faqList.appendChild(faqItem);
            found++;
        }
    }

    if (found === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }

    let questions = document.querySelectorAll(".faq-question");

    questions.forEach(function(button) {
        button.addEventListener("click", function() {
            let answer = button.nextElementSibling;
            if (answer.style.display === "block") {
                answer.style.display = "none";
            } else {
                answer.style.display = "block";
            }

        });
    });

}


// Searching  
searchInput.addEventListener("input", function() {
    displayFAQs();
});


// Filtering the faqs
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {
        selectedCategory = button.getAttribute("data-category");
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });
        button.classList.add("active");
        displayFAQs();
    });

});


// Display faqs
displayFAQs();