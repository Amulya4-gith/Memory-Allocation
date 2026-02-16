function analyze() {
    let freeBlocks = 3; 
    let totalBlocks = 5;

    let index = (freeBlocks / totalBlocks) * 100;
    let risk = "LOW";

    if (index > 50) risk = "HIGH";
    else if (index > 20) risk = "MEDIUM";

    document.getElementById("risk").innerText =
        "Fragmentation Risk: " + risk;
}
