import StoryPage from "./StoryPage";
import { ConfigProvider } from "@/providers";
import { LanguageProvider } from "@/providers";
import { translations } from "@/config";

const withProviders = (Story) => (
    <ConfigProvider>
        <LanguageProvider defaultLocale="ti" translations={translations}>
            <Story />
        </LanguageProvider>
    </ConfigProvider>
);

export default {
    title: "Story/StoryPage",
    component: StoryPage,
    decorators: [withProviders],
};

// Stories using illustration + translation keys — text is resolved by the active language
export const RoostersPlan = {
    args: {
        pageData: {
            illustration: "roosters_plan",
            title: "roosters_plan.title",
            text: [
                "roosters_plan.text.0",
                "roosters_plan.text.1",
                "roosters_plan.text.2",
            ],
        },
    },
};

export const TheLesson = {
    args: {
        pageData: {
            illustration: "the_lesson",
            title: "the_lesson.title",
            text: ["the_lesson.text.0", "the_lesson.text.1"],
            choices: [{ text: "the_lesson.choices.0", nextPage: 0 }],
        },
    },
};

// Stories using a plain image — text is passed as-is (no translation lookup needed)
export const Introduction = {
    args: {
        pageData: {
            background: "#f6f2ea",
            title: "The Forgotten Forest",
            image: {
                src: "https://picsum.photos/800/400?random=1",
                alt: "Forest",
                width: "100%",
                align: "center",
            },
            text: [
                "The forest had been silent for a hundred years.",
                "Only the bravest travelers dared enter beneath its ancient trees.",
            ],
            choices: [
                { text: "Enter the forest" },
                { text: "Return home" },
            ],
        },
    },
};

export const CharacterDialogue = {
    args: {
        pageData: {
            background: "#eef7ff",
            title: "A Strange Encounter",
            image: {
                src: "https://picsum.photos/500/500?random=2",
                alt: "Old man",
                width: "45%",
                align: "left",
            },
            text: [
                '"Welcome," the old man smiled.',
                '"You are not the first to seek the crystal, but perhaps you will be the last."',
            ],
            choices: [
                { text: "Ask about the crystal" },
                { text: "Continue walking" },
            ],
        },
    },
};
