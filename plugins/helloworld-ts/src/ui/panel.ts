export function createMeshyPanel(): HTMLElement {
    const panel = document.createElement("div");

    panel.style.cssText = `
        padding: 20px;
        width: 320px;
        color: white;
        background: #20212b;
        border-radius: 12px;
        font-family: Arial, sans-serif;
    `;

    const title = document.createElement("h2");
    title.textContent = "Meshy AI 3D Generator";

    const description = document.createElement("textarea");
    description.placeholder = "Describe your 3D model...";
    description.style.cssText = `
        width: 100%;
        height: 90px;
        margin: 12px 0;
        padding: 10px;
        box-sizing: border-box;
    `;

    const generate = document.createElement("button");
    generate.textContent = "Generate 3D Model";
    generate.style.cssText = `
        width: 100%;
        padding: 12px;
        background: #7657ff;
        color: white;
        border: none;
        border-radius: 6px;
        cursor: pointer;
    `;

    const status = document.createElement("p");
    status.textContent = "Ready to generate.";

    generate.onclick = () => {
        status.textContent = description.value.trim()
            ? "Meshy AI connection will be added next."
            : "Please describe your 3D model first.";
    };

    panel.append(title, description, generate, status);

    return panel;
}
