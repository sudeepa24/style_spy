
const styles = {
    Casual: "Comfortable and simple everyday fashion.",
    Traditional: "Beautiful cultural clothing and designs.",
    Formal: "Neat and professional fashion style.",
    Sporty: "Active and comfortable sports fashion."
};

function showStyle(style) {
    document.getElementById("result").innerHTML = `
        <h3>${style} Style</h3>
        <p>${styles[style]}</p>
    `;
}

document.getElementById("casualBtn").addEventListener("click", () => showStyle("Casual"));
document.getElementById("traditionalBtn").addEventListener("click", () => showStyle("Traditional"));
document.getElementById("formalBtn").addEventListener("click", () => showStyle("Formal"));
document.getElementById("sportyBtn").addEventListener("click", () => showStyle("Sporty"));

document.getElementById("analyzeBtn").addEventListener("click", async () => {
    const result = document.getElementById("result");

    try {
        const [tab] = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        if (!tab || !tab.id || !tab.url || !tab.url.startsWith("http")) {
            result.innerHTML = "<p>Please open a normal website first!</p>";
            return;
        }

        const [data] = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: () => {
                const body = getComputedStyle(document.body);
                const heading = document.querySelector("h1, h2");

                return {
                    background: body.backgroundColor,
                    color: body.color,
                    font: body.fontFamily,
                    headingFont: heading
                        ? getComputedStyle(heading).fontFamily
                        : "Not found"
                };
            }
        });

        const style = data.result;

        result.innerHTML = `
            <h3>🎨 Website Style Analysis</h3>
            <p>Background: ${style.background}</p>
            <p>Text Color: ${style.color}</p>
            <p>Body Font: ${style.font}</p>
            <p>Heading Font: ${style.headingFont}</p>
        `;

    } catch (error) {
        result.innerHTML = "<p>Website analysis failed. Try another website.</p>";
        console.error(error);
    }
});

