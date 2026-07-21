import { useState } from "react";
import styles from "./Story.module.css";
import StoryPage from "../StoryPage/StoryPage";
import defaultPages from "./story.json";

export default function Story({ pages }) {
    const story = pages ?? defaultPages;
    const [pageIndex, setPageIndex] = useState(0);

    const page = story[pageIndex];

    const nextPage = () => {
        if (pageIndex < story.length - 1) setPageIndex(pageIndex + 1);
    };

    const previousPage = () => {
        if (pageIndex > 0) setPageIndex(pageIndex - 1);
    };

    const handleChoice = (choice) => {
        if (choice.nextPage != null) {
            setPageIndex(choice.nextPage);
            return;
        }
        nextPage();
    };

    return (
        <div className={styles.story}>
            <StoryPage pageData={page} onChoice={handleChoice} />

            <div className={styles.navigation}>
                <button onClick={previousPage} disabled={pageIndex === 0}>
                    ←
                </button>

                <span>{pageIndex + 1} / {story.length}</span>

                <button onClick={nextPage} disabled={pageIndex === story.length - 1}>
                    →
                </button>
            </div>
        </div>
    );
}
