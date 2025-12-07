export const analyzeInput = (input) => {
    const text = input.toLowerCase();

    // Default response
    let response = {
        text: "I'm here to help. Tell me how you're feeling or what you want to achieve.",
        mix: null // No change
    };

    // Keyword Matching
    if (text.includes('stress') || text.includes('anxious') || text.includes('panic') || text.includes('overwhelmed')) {
        return {
            text: "Take a deep breath. I'm setting a calming environment for you. Focus on the rain and let the tension go.",
            mix: { rain: 0.8, coffee: 0.0, fire: 0.2 },
            mood: 'Calm'
        };
    }

    if (text.includes('tired') || text.includes('sleep') || text.includes('exhausted')) {
        return {
            text: "It sounds like you need some rest. I'll lower the lights and play some gentle white noise.",
            mix: { rain: 0.3, coffee: 0.0, fire: 0.0 }, // Gentle rain
            mood: 'Sleepy'
        };
    }

    if (text.includes('focus') || text.includes('work') || text.includes('study') || text.includes('code')) {
        return {
            text: "Let's get in the zone. I'll turn up the coffee shop vibes to keep you alert and productive.",
            mix: { rain: 0.2, coffee: 0.8, fire: 0.0 },
            mood: 'Focus'
        };
    }

    if (text.includes('sad') || text.includes('depressed') || text.includes('lonely')) {
        return {
            text: "I'm sorry you're feeling down. Here is a warm, cozy fire to keep you company. You are not alone.",
            mix: { rain: 0.1, coffee: 0.1, fire: 0.9 },
            mood: 'Cozy'
        };
    }

    if (text.includes('hello') || text.includes('hi') || text.includes('hey')) {
        return {
            text: "Hello there! I'm your Mindset Companion. How are you feeling right now?",
            mix: null
        };
    }

    return response;
};
