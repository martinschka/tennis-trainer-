const screens = document.querySelectorAll(".screen");

const startButton = document.getElementById("start-button");
const homeButton = document.getElementById("home-button");

function showScreen(screenId) {
    screens.forEach(screen => {
        screen.hidden = screen.id !== screenId;
    });

    if (screenId === "practice-screen") {
        startCamera();
    } else {
        stopCamera();
    }

    window.scrollTo(0, 0);
}

startButton.addEventListener("click", () => {
    showScreen("movement-screen");
    homeButton.focus();
});

homeButton.addEventListener("click", () => {
    showScreen("home-screen");
    startButton.focus();
});


// Movement data

const movements = {
    forehand: {
        name: "Forehand",
        gif: "assets/Forehand.gif",
        steps: [
            {
                title: "Prepare",
                description: "Bend your knees slightly and turn your shoulders."
            },
            {
                title: "Swing",
                description: "Rotate your body and swing forward smoothly."
            },
            {
                title: "Follow through",
                description: "Finish the movement naturally across your body."
            }
        ]
    },

    backhand: {
        name: "Backhand",
        gif: "assets/Backhand.gif",
        steps: [
            {
                title: "Prepare",
                description: "Turn your shoulders and keep your knees slightly bent."
            },
            {
                title: "Swing",
                description: "Rotate your body and guide the racket forward."
            },
            {
                title: "Follow through",
                description: "Complete the swing while maintaining your balance."
            }
        ]
    },

    serve: {
        name: "Serve",
        gif: "assets/Serve.gif",
        steps: [
            {
                title: "Prepare",
                description: "Stand sideways and keep your body relaxed."
            },
            {
                title: "Reach",
                description: "Raise your racket arm and extend upwards."
            },
            {
                title: "Follow through",
                description: "Complete the motion smoothly across your body."
            }
        ]
    },

    volley: {
        name: "Volley",
        gif: "assets/Volley.gif",
        steps: [
            {
                title: "Prepare",
                description: "Keep your racket in front of you and bend your knees slightly."
            },
            {
                title: "Move forward",
                description: "Use a short, controlled racket movement."
            },
            {
                title: "Recover",
                description: "Return to your ready position."
            }
        ]
    }
};

let selectedMovement = null;


// Movement selection and technique guide

const movementCards = document.querySelectorAll(".movement-card");
const techniqueTitle = document.getElementById("technique-title");
const techniqueSteps = document.getElementById("technique-steps");
const movementsButton = document.getElementById("movements-button");
const techniqueImage = document.getElementById("technique-image");

movementCards.forEach(card => {
    card.addEventListener("click", () => {
        selectedMovement = card.dataset.movement;

        const movement = movements[selectedMovement];

        techniqueImage.src = movement.gif;
        techniqueImage.alt = movement.name + " demonstration in slow motion";
        techniqueTitle.textContent = movement.name;

        techniqueSteps.innerHTML = movement.steps.map((step, index) => `
            <div class="technique-step">
                <span class="step-number">${index + 1}</span>

                <div class="step-text">
                    <h4>${step.title}</h4>
                    <p>${step.description}</p>
                </div>
            </div>
        `).join("");

        showScreen("technique-screen");
        movementsButton.focus();
    });
});

movementsButton.addEventListener("click", () => {
    showScreen("movement-screen");

    if (selectedMovement) {
        document.querySelector(
            `[data-movement="${selectedMovement}"]`
        ).focus();
    }
});


// Practice session

const practiceButton = document.getElementById("practice-button");
const guideButton = document.getElementById("guide-button");
const practiceTitle = document.getElementById("practice-title");
const practiceInstruction = document.getElementById("practice-instruction");

let swingCount = 0;
let demoAttempts = 0;

practiceButton.addEventListener("click", () => {
    const movement = movements[selectedMovement];

    practiceTitle.textContent =
        `Practise your ${movement.name.toLowerCase()}.`;

    practiceInstruction.textContent =
        `Perform a ${movement.name.toLowerCase()} movement at your own pace.`;

    swingCount = 0;
    demoAttempts = 0;

    document.getElementById("tracking-status").textContent = "Demo mode";
    document.getElementById("swing-count").textContent = swingCount;
    document.getElementById("waiting-feedback").hidden = false;
    document.getElementById("swing-feedback").hidden = true;
    document.getElementById("accuracy-container").hidden = true;
    document.getElementById("feedback-note").textContent = "Take your time.";

    showScreen("practice-screen");
    guideButton.focus();
});

guideButton.addEventListener("click", () => {
    showScreen("technique-screen");
    practiceButton.focus();
});


// Visual feedback

const simulateButton = document.getElementById("simulate-button");

function displayFeedback(result) {
    if (document.getElementById("practice-screen").hidden) {
        return;
    }

    const positiveBox = document.querySelector(".feedback-positive");
    const suggestionBox = document.querySelector(".feedback-suggestion");
    const feedbackTitle = document.getElementById("feedback-title");
    const trackingStatus = document.getElementById("tracking-status");
    const feedbackNote = document.getElementById("feedback-note");
    const accuracyContainer = document.getElementById("accuracy-container");

    document.getElementById("waiting-feedback").hidden = true;
    document.getElementById("swing-feedback").hidden = false;

    trackingStatus.textContent = result.simulated
        ? "Demo mode - simulated feedback"
        : "Swing detected";

    // Update the feedback title

    if (result.status === "good") {
        feedbackTitle.textContent = "Nice swing!";
        feedbackNote.textContent = "Keep going at your own pace.";

    } else if (result.status === "adjustment") {
        feedbackTitle.textContent = "Keep finding your flow.";
        feedbackNote.textContent = "Ready for your next swing whenever you are.";

    } else {
        feedbackTitle.textContent = "Movement not fully detected.";
        feedbackNote.textContent = "Try another swing whenever you're ready.";
    }

    // Only count detected swings

    if (result.status !== "unclear") {
        swingCount++;
    }

    document.getElementById("swing-count").textContent = swingCount;

    // Show feedback only when available

    positiveBox.hidden = !result.positive;
    suggestionBox.hidden = !result.suggestion;

    document.getElementById("positive-feedback").textContent =
        result.positive || "";

    document.getElementById("suggestion-feedback").textContent =
        result.suggestion || "";

    // Optional accuracy

    if (
        !result.simulated &&
        result.status !== "unclear" &&
        Number.isFinite(result.accuracy) &&
        result.accuracy >= 0 &&
        result.accuracy <= 100
    ) {
        accuracyContainer.hidden = false;

        document.getElementById("accuracy-value").textContent =
            `${Math.round(result.accuracy)}%`;

    } else {
        accuracyContainer.hidden = true;
    }
}


// Simulated tracking for testing

simulateButton.addEventListener("click", () => {
    demoAttempts++;

    const result = getDemoFeedback(selectedMovement, demoAttempts);

    displayFeedback(result);
});


// Session summary

const endSessionButton = document.getElementById("end-session-button");
const summaryHomeButton = document.getElementById("summary-home-button");
const summaryMovementsButton = document.getElementById("summary-movements-button");
const repeatButton = document.getElementById("repeat-button");

endSessionButton.addEventListener("click", () => {
    document.getElementById("summary-movement").textContent =
        movements[selectedMovement].name;

    document.getElementById("summary-count").textContent = swingCount;

    const demoNote = document.getElementById("summary-demo-note");
    const summaryTitle = document.getElementById("summary-title");
    const summaryMessage = document.getElementById("summary-message");

    if (swingCount > 0) {
        summaryTitle.textContent = "That's a wrap!";
        summaryMessage.textContent =
            "Every practice session is a step forward.";

    } else {
        summaryTitle.textContent = "Session ended";
        summaryMessage.textContent =
            "You can come back whenever you feel ready.";
    }

    demoNote.hidden = demoAttempts === 0;

    showScreen("summary-screen");
    repeatButton.focus();
});

summaryHomeButton.addEventListener("click", () => {
    showScreen("home-screen");
    startButton.focus();
});

summaryMovementsButton.addEventListener("click", () => {
    showScreen("movement-screen");
    homeButton.focus();
});

repeatButton.addEventListener("click", () => {
    practiceButton.click();
});

// Live camera

const liveCamera = document.getElementById("live-camera");
const cameraPlaceholder = document.getElementById("camera-placeholder");
const cameraMessage = document.getElementById("camera-message");

let cameraStream = null;
let cameraRequest = 0;

async function startCamera() {
    const request = ++cameraRequest;

    cameraMessage.textContent = "Connecting to camera...";
    cameraPlaceholder.hidden = false;

    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: "user"
            },
            audio: false
        });

        if (request !== cameraRequest) {
            stream.getTracks().forEach(track => track.stop());
            return;
        }

        cameraStream = stream;
        liveCamera.srcObject = cameraStream;

        liveCamera.hidden = false;
        cameraPlaceholder.hidden = true;

    } catch (error) {
        if (request !== cameraRequest) {
            return;
        }

        liveCamera.hidden = true;
        cameraPlaceholder.hidden = false;

        cameraMessage.textContent =
            "Camera unavailable. You can still practise.";

        console.error("Camera error:", error);
    }
}

function stopCamera() {
    cameraRequest++;

    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
    }

    liveCamera.srcObject = null;
    liveCamera.hidden = true;
    cameraPlaceholder.hidden = false;

    cameraMessage.textContent = "Camera not connected";
}