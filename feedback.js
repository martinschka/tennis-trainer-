// Simulated feedback examples for interface testing
// These will be replaced by real tracking results

const demoFeedback = {
    forehand: [
        {
            status: "good",
            positive: "Your racket movement was smooth and controlled.",
            suggestion: null
        },
        {
            status: "adjustment",
            positive: "Your racket rotation was consistent.",
            suggestion: "Try accelerating more gradually."
        },
        {
            status: "adjustment",
            positive: null,
            suggestion: "Try a smoother follow through."
        }
    ],

    backhand: [
        {
            status: "good",
            positive: "Your forearm movement was controlled.",
            suggestion: null
        },
        {
            status: "adjustment",
            positive: "Your swing speed was consistent.",
            suggestion: "Try a smoother racket rotation."
        },
        {
            status: "adjustment",
            positive: null,
            suggestion: "Try slowing down the end of your swing."
        }
    ],

    serve: [
        {
            status: "good",
            positive: "Your racket movement was smooth.",
            suggestion: null
        },
        {
            status: "adjustment",
            positive: "Your racket rotation was controlled.",
            suggestion: "Try accelerating more gradually."
        },
        {
            status: "adjustment",
            positive: null,
            suggestion: "Try a smoother follow through."
        }
    ],

    volley: [
        {
            status: "good",
            positive: "Your racket movement was short and controlled.",
            suggestion: null
        },
        {
            status: "adjustment",
            positive: "Your racket orientation was stable.",
            suggestion: "Try shortening your swing."
        },
        {
            status: "adjustment",
            positive: null,
            suggestion: "Try reducing unnecessary racket rotation."
        }
    ]
};

function getDemoFeedback(movement, swingNumber) {
    const examples = demoFeedback[movement];

    if (!examples || swingNumber % 5 === 0) {
        return {
            status: "unclear",
            positive: null,
            suggestion: null,
            accuracy: null,
            simulated: true
        };
    }

    const index = (swingNumber - 1) % examples.length;

    return {
        ...examples[index],
        accuracy: null,
        simulated: true
    };
}