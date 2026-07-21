import { useState } from "react";
import { useLanguage } from "@/providers";
import Story from "../Story/Story";
import styles from "./Stories.module.css";

// Eagerly import every JSON file in the stories/ subfolder
const storyModules = import.meta.glob('./stories/*.json', { eager: true });

const allStories = Object.entries(storyModules).map(([path, mod]) => {
    const slug = path.replace('./stories/', '').replace('.json', '');
    // Derive a display name from the filename as fallback
    const fallbackName = slug
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
    const pages = mod.default ?? mod;
    return { slug, fallbackName, pages };
});

export default function Stories() {
    const { t } = useLanguage();
    const [activeSlug, setActiveSlug] = useState(allStories[0]?.slug ?? '');

    const activeStory = allStories.find((s) => s.slug === activeSlug) ?? allStories[0];

    // Resolve the display title for a story: use the translated first-page title
    // if the key resolves, otherwise fall back to the filename-derived name.
    function storyLabel(story) {
        const firstTitleKey = story.pages?.[0]?.title;
        if (!firstTitleKey) return story.fallbackName;
        const resolved = t(firstTitleKey);
        return resolved !== firstTitleKey ? resolved : story.fallbackName;
    }

    if (!activeStory) return null;

    return (
        <div className={styles.root}>
            {allStories.length > 1 && (
                <div className={styles.selectorBar}>
                    <select
                        className={styles.select}
                        value={activeSlug}
                        onChange={(e) => setActiveSlug(e.target.value)}
                        aria-label="Choose a story"
                    >
                        {allStories.map((s) => (
                            <option key={s.slug} value={s.slug}>
                                {storyLabel(s)}
                            </option>
                        ))}
                    </select>
                </div>
            )}

            {/* key forces Story to remount (reset page index) when the story changes */}
            <Story key={activeSlug} pages={activeStory.pages} />
        </div>
    );
}
