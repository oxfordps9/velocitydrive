// main.js - Yeh script aapke saare HTML pages par kaam karegi

document.addEventListener("DOMContentLoaded", () => {
    console.log("🚀 Velocity Drive Elite System Loaded Successfully!");

    // 1. Dynamic Year Update (Footer ke liye)
    // Yeh script automatically footer mein current year text update kar degi
    const footerParagraph = document.querySelector("footer p");
    if (footerParagraph) {
        const currentYear = new Date().getFullYear(); 
        footerParagraph.innerHTML = `&copy; ${currentYear} Velocity Drive. All Rights Reserved.`;
    }

    // 2. Click Tracker for WhatsApp Buttons (Skill Showcase)
    // Jab bhi client kisi WhatsApp button par click karega, console mein log chalega
    const whatsappLinks = document.querySelectorAll("a[href*='wa.me']");
    whatsappLinks.forEach(link => {
        link.addEventListener("click", () => {
            console.log(`💬 WhatsApp connection initiated at: ${new Date().toLocaleTimeString()}`);
        });
    });
});