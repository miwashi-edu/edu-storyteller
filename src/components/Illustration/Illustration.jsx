import styles from './Illustration.module.css';

const svgModules = import.meta.glob('./images/*.svg', { query: '?url', import: 'default', eager: true });

function getSvgUrl(name) {
    return svgModules[`./images/${name}.svg`];
}

export default function Illustration({ name, title, text = [], choices = [], onChoice }) {
    const svgUrl = getSvgUrl(name);

    return (
        <div
            className={styles.container}
            style={{ backgroundImage: `url(${svgUrl})` }}
        >
            <div className={styles.overlay}>
                {title && <h2 className={styles.title}>{title}</h2>}

                {text.length > 0 && (
                    <div className={styles.text}>
                        {text.map((paragraph, i) => (
                            <p key={i}>{paragraph}</p>
                        ))}
                    </div>
                )}

                {choices.length > 0 && (
                    <div className={styles.choices}>
                        {choices.map((choice, i) => (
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
