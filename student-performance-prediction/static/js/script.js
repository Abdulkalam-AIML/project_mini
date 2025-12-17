function predict() {
    let study_hours = document.getElementById("study_hours").value;
    let attendance = document.getElementById("attendance").value;
    let previous_score = document.getElementById("previous_score").value;

    const output = document.getElementById("output");

    // Show loading
    output.innerText = "⏳ Predicting...";
    output.style.color = "#00fff0";

    fetch("/predict", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                study_hours: study_hours,
                attendance: attendance,
                previous_score: previous_score
            })
        })
        .then(response => response.json())
        .then(data => {
            output.innerText = "🎯 RESULT: " + data.result;

            // Color based on result
            if (data.result.includes("PASS")) {
                output.style.color = "#00ff88";
            } else {
                output.style.color = "#ff4d4d";
            }
        })
        .catch(error => {
            output.innerText = "❌ Error occurred";
            output.style.color = "red";
        });
}