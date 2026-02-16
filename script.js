let stepDelay = 700;

function runAlgo(type) {
    let blocks = document.getElementById("blocks").value.split(" ").map(Number);
    let processes = document.getElementById("processes").value.split(" ").map(Number);

    let remaining = [...blocks];
    let allocation = new Array(processes.length).fill(-1);
    let table = document.getElementById("result");
    table.innerHTML = "";

    document.getElementById("title").innerText =
        "--- " + type.toUpperCase() + " FIT ALLOCATION ---";

    // Step-by-step allocation
    processes.forEach((p, i) => {
        setTimeout(() => {
            let index = -1;

            if (type === "first") {
                for (let j = 0; j < remaining.length; j++)
                    if (remaining[j] >= p) { index = j; break; }
            }
            else if (type === "best") {
                let best = Infinity;
                for (let j = 0; j < remaining.length; j++)
                    if (remaining[j] >= p && remaining[j] < best) {
                        best = remaining[j]; index = j;
                    }
            }
            else if (type === "worst") {
                let worst = -1;
                for (let j = 0; j < remaining.length; j++)
                    if (remaining[j] >= p && remaining[j] > worst) {
                        worst = remaining[j]; index = j;
                    }
            }

            if (index !== -1) {
                allocation[i] = index;
                remaining[index] -= p;
            }

            table.innerHTML += `
                <tr>
                    <td>P${i + 1}</td>
                    <td>${p}</td>
                    <td>${allocation[i] !== -1 ? "B" + (allocation[i] + 1) : "Not Allocated"}</td>
                </tr>`;
        }, i * stepDelay);
    });

    // After allocation → analysis
    setTimeout(() => analyze(blocks, remaining), processes.length * stepDelay + 500);
}

function analyze(blocks, remaining) {
    let total = blocks.reduce((a, b) => a + b, 0);
    let frag = remaining.reduce((a, b) => a + b, 0);
    let percent = (frag / total) * 100;

    document.getElementById("frag").innerText =
        "Fragmentation: " + percent.toFixed(2) + "%";

    let risk = percent < 20 ? "LOW" : percent < 40 ? "MEDIUM" : "HIGH";
    document.getElementById("risk").innerText = "Risk Level: " + risk;

    // Self-healing + compaction
    if (risk === "HIGH") {
        let compacted = frag;
        document.getElementById("heal").innerText =
            "[SELF-HEALING ACTIVATED]\n" +
            "Performing memory compaction...\n" +
            "Free memory merged into one block = " + compacted + "\n" +
            "System switched to BEST FIT after healing.";
    } else {
        document.getElementById("heal").innerText = "";
    }
}
