
// Getting the form and result area
//
let form = document.getElementById("stressForm");
let result = document.getElementById("result");


// Function to calculate the result
function calculateScore() {

    let assignments = Number(document.getElementById("assignments").value);
    let schedule = Number(document.getElementById("schedule").value);
    let breaks = Number(document.getElementById("breaks").value);
    let workload = Number(document.getElementById("workload").value);

    let total = assignments + schedule + breaks + workload;
    let score = Math.round((total / 16) * 100);

    return score;
}

//After submission
form.addEventListener("submit", function(event) {
    event.preventDefault();
    let score = calculateScore();

    let message = "";
    let message1="";

    if (score >= 75) {
        message1 = "Normal Stress";
        message = "You're managing your workload well! Keep up your healthy study habits, maintain a balanced routine, and remember to take breaks.";
    
    }
    else if (score >= 50) {
        message1 = "Moderate Stress";
        message = "You may be experiencing some pressure. Try organising your tasks, setting priorities, and making time to recharge. Explore our Study Guide for helpful tips.";
    
    }
    else if (score >= 25) {
        message1 = "Severe Stress";
        message = "Your workload or stress levels may be becoming difficult to manage. Take a step back, focus on what matters most, and consider reaching out to a friend, instructor, or campus counsellor for support. Explore our Study Guide for more helpful tips.";
    
    }
    else {
        message1 = "Critical Stress";
        message = "It sounds like you may be experiencing significant stress. Your well-being comes first. Take a break, reach out to someone you trust, and consider contacting a campus counsellor for professional support. Explore our Study Guide for more helpful tips.";
    }

    // Displaying result
    result.style.display = "block";
    result.innerHTML =
//browser renders html tags- and uses th elements accordingly - text /heading styles and formatting
        "<h2>Your Result: " + message1 + "<p>" + message + "</p>" +

        "<p><a href='details.html#study'>Explore Our Study Tips</a></p>" +

        "<button type='button' class='try-again-btn' id='tryAgain'>Try Again</button>";


    // Try again button
    document.getElementById("tryAgain").addEventListener("click", function() {
        
        //resets every box
        form.reset();
        result.style.display = "none"; //hides result box

    });

});
