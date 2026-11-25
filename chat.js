
// =========================
// PexiNest AI
// =========================

const chatArea = document.querySelector(".chat-area");
const textarea = document.querySelector("textarea");
const sendBtn = document.querySelector(".send-btn");
const clearChatBtn = document.querySelector(".Clear-Chat");

// التأكد من وجود عناصر الشات
if (chatArea && textarea && sendBtn && clearChatBtn) {

    // زر الإرسال
    sendBtn.addEventListener("click", sendMessage);

    // الإرسال بـ Enter
    textarea.addEventListener("keydown", function (e) {

        if (e.key === "Enter" && !e.shiftKey) {

            e.preventDefault();

            sendMessage();

        }

    });

    // زر مسح المحادثة
    clearChatBtn.addEventListener("click", clearChat);

} else {

    console.error("PixelNest AI: Some chat elements were not found.");

}


// معرفة هل المستخدم كتب عربي
function isArabic(text) {

    return /[\u0600-\u06FF]/.test(text);

}


// إرسال الرسالة
function sendMessage() {

    const message = textarea.value.trim();

    if (message === "") return;

    addMessage("🧑", "You", message);

    textarea.value = "";

    setTimeout(() => {

        const reply = findAnswer(message);

        addMessage("🤖", "PixelNest AI", reply);

    }, 500);

}


// البحث عن الإجابة
function findAnswer(question) {

    const text = question.toLowerCase();

    let bestAnswer = null;
    let bestScore = 0;

    for (const item of knowledge) {

        let score = 0;

        for (const keyword of item.keywords) {

            if (text.includes(keyword.toLowerCase())) {

                score++;

            }

        }

        if (score > bestScore) {

            bestScore = score;

            if (isArabic(question)) {

                if (Array.isArray(item.answer_ar)) {

                    bestAnswer = randomAnswer(item.answer_ar);

                } else {

                    bestAnswer = item.answer_ar;

                }

            } else {

                if (Array.isArray(item.answer_en)) {

                    bestAnswer = randomAnswer(item.answer_en);

                } else {

                    bestAnswer = item.answer_en;

                }

            }

        }

    }

    if (bestAnswer) {

        return bestAnswer;

    }

    return isArabic(question)

        ? "❌ آسف، أنا مبرمج للإجابة على الأسئلة المتعلقة بهذا الموقع فقط."

        : "❌ Sorry, I'm programmed to answer only questions related to this website.";

}


// اختيار رد عشوائي
function randomAnswer(list) {

    if (!Array.isArray(list) || list.length === 0) {

        return "";

    }

    return list[Math.floor(Math.random() * list.length)];

}


// إضافة رسالة للشات
function addMessage(icon, name, text) {

    const message = document.createElement("div");

    message.className =
        icon === "🧑"
            ? "message-user"
            : "message-ai";

    const avatar = document.createElement("div");

    avatar.className = "avatar";

    avatar.textContent = icon;

    const textContainer = document.createElement("div");

    textContainer.className = "text";

    const heading = document.createElement("h3");

    heading.textContent = name;

    const paragraph = document.createElement("p");

    paragraph.textContent = text;

    textContainer.appendChild(heading);

    textContainer.appendChild(paragraph);

    message.appendChild(avatar);

    message.appendChild(textContainer);

    chatArea.appendChild(message);

    chatArea.scrollTop = chatArea.scrollHeight;

}


// مسح المحادثة
function clearChat() {

    chatArea.innerHTML = "";

    addMessage(

        "🤖",

        "PixelNest AI",

        "👋 Welcome! I'm the official AI assistant for PixelNest. Feel free to ask me anything."

    );

}
