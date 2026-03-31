function calculate() {
    let m1 = document.getElementById("m1").value;
    let m2 = document.getElementById("m2").value;
    let m3 = document.getElementById("m3").value;

    // Validation
    if (m1 === "" || m2 === "" || m3 === "") {
        document.getElementById("result").innerHTML = "<span class='error'>Please enter all marks</span>";
        return;
    }

    m1 = Number(m1);
    m2 = Number(m2);
    m3 = Number(m3);

    if (m1 > 100 || m2 > 100 || m3 > 100) {
        document.getElementById("result").innerHTML = "<span class='error'>Marks should be ≤ 100</span>";
        return;
    }

    let total = m1 + m2 + m3;
    let average = total / 3;

    // Grade calculation
    let grade;
    if (average >= 90) grade = "A+";
    else if (average >= 75) grade = "A";
    else if (average >= 60) grade = "B";
    else if (average >= 50) grade = "C";
    else grade = "Fail";

    document.getElementById("result").innerHTML =
        "Total = " + total + "<br>" +
        "Average = " + average.toFixed(1) + "<br>" +
        "Grade = " + grade;
}
