import { words } from "./words";

function getRandomIndex(array: string[]): number {
    return Math.floor(Math.random() * array.length)
}

export function getRandomWord(): string {
    return words[getRandomIndex(words)]
}

export function getFarewellText(): string {
    const options: string[] = [
        "Oops! That's not it. Try again!",
        "Not quite! Let's see if you can make a comeback!",
        "Wrong! But hey, at least you're consistent!",
        "Nope! But I appreciate your creativity!",
        "Good effort!",
        "Nice try!",
        "My eyelashes flew off!",
        "That guess? A total flop!",
        "You slayed it! R.I.P to your last guess!",
        "Remember, every flop is a step toward greatness!",
        "Wrong! But don't worry, we all have our flop moments.",
        "Yikes! That guess deserves its own TikTok!",
        "I will give Jiafei your home address!",
        "I will tie you up and throw you in my basement!",
        "Welcome to the haunted house!",
        "Your flop era is very much showing."
    ];

    return options[getRandomIndex(options)];
}