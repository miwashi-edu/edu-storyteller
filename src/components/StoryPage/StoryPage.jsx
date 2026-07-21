import styles from "./StoryPage.module.css";
import Illustration from "../Illustration/Illustration";
import LanguageSwitch from "../LanguageSwitch/LanguageSwitch";
import { useLanguage } from "@/providers";

export default function StoryPage({ pageData, onChoice }) {
    const { t } = useLanguage();

    if (!pageData) return null;

    const {
        background = "#fff",
        illustration,
        image,
        title,
        text = [],
        choices = [],
    } = pageData;

    const resolvedTitle = title ? t(title) : undefined;
    const resolvedText = text.map((key) => t(key));
    const resolvedChoices = choices.map((choice) => ({
        ...choice,
        text: t(choice.text),
    }));

    if (illustration) {
        return (
            <div className={styles.page} style={{ background }}>
                <LanguageSwitch className={styles.languageSwitch} />
                <div className={styles.content}>
                    <Illustration
                        name={illustration}
                        title={resolvedTitle}
                        text={resolvedText}
                        choices={resolvedChoices}
                        onChoice={onChoice}
                    />
                </div>
            </div>
        );
    }

    return (
        <div className={styles.page} style={{ background }}>
            <LanguageSwitch className={styles.languageSwitch} />
            <div className={styles.content}>
                {resolvedTitle && <h1 className={styles.title}>{resolvedTitle}</h1>}

                {image && (
                    <div
                        className={`${styles.imageContainer} ${
                            styles[image.align || "center"]
                        }`}
                    >
                        <img
                            src={image.src}
                            alt={image.alt || ""}
                            className={styles.image}
                            style={{ width: image.width || "100%" }}
                        />
                    </div>
                )}

                <div className={styles.text}>
                    {resolvedText.map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                    ))}
                </div>

                {resolvedChoices.length > 0 && (
                    <div className={styles.choices}>
                        {resolvedChoices.map((choice, i) => (
                            <button
                                key={i}
                                className={styles.choice}
                                onClick={() => onChoice?.(choice)}
                            >
                                {choice.text}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
