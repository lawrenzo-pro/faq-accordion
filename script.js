document.addEventListener("DOMContentLoaded", () => {
    const triggers = document.querySelectorAll(".accordion-trigger");
    triggers.forEach(trigger => {
        trigger.addEventListener("click", () => {
            const isExpanded = trigger.getAttribute("aria-expanded") === "true";
            const panelId = trigger.getAttribute("aria-controls");
            const panel = document.getElementById(panelId);
            if (isExpanded) {
                trigger.setAttribute("aria-expanded", "false");
                setTimeout(() => {
                    panel.setAttribute("hidden", "");
                }, 300);  
            } else {
                trigger.setAttribute("aria-expanded", "true");
                panel.removeAttribute("hidden");
            }
        });
    });
});