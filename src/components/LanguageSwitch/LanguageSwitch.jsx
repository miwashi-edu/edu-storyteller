import { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/providers";
import { LANGUAGES } from "@/config";
import styles from "./LanguageSwitch.module.css";

function LanguageSwitch({
    languages = LANGUAGES,
    current,
    onChange,
    disabled = false,
    mode = "menu",
    storageKey = "language",
    ...restProps
}) {
    const { language: contextLanguage, setLanguage: contextSetLanguage } = useLanguage();
    const safeLanguages = Array.isArray(languages) ? languages : [];

    const isControlled = current !== undefined;
    const [internalCurrent, setInternalCurrent] = useState(() => {
        if (isControlled) return current;
        try {
            return window.localStorage.getItem(storageKey) || contextLanguage || safeLanguages[0]?.code;
        } catch {
            return contextLanguage || safeLanguages[0]?.code;
        }
    });

    const activeCode = isControlled ? current : internalCurrent;
    const [open, setOpen] = useState(false);
    const rootRef = useRef(null);

    useEffect(() => {
        if (!isControlled) return;
        setInternalCurrent(current);
    }, [isControlled, current]);

    useEffect(() => {
        try {
            if (storageKey && activeCode) window.localStorage.setItem(storageKey, activeCode);
        } catch { /* ignore */ }
    }, [activeCode, storageKey]);

    const handleChange = (code) => {
        if (!code) return;
        if (!isControlled) setInternalCurrent(code);
        if (typeof onChange === "function") {
            onChange(code);
        } else {
            contextSetLanguage(code);
        }
    };

    useEffect(() => {
        function onClickOutside(e) {
            if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
        }
        document.addEventListener("mousedown", onClickOutside);
        return () => document.removeEventListener("mousedown", onClickOutside);
    }, []);

    if (mode === "menu") {
        const active = safeLanguages.find((l) => l.code === activeCode) || safeLanguages[0];
        const isDisabled = disabled || safeLanguages.length <= 1;

        return (
            <div ref={rootRef} className={styles.menuRoot} {...restProps}>
                <button
                    type="button"
                    className={[styles.button, styles.active, isDisabled && styles.disabled]
                        .filter(Boolean).join(" ")}
                    disabled={isDisabled}
                    onClick={() => setOpen((v) => !v)}
                    aria-haspopup="listbox"
                    aria-expanded={open}
                    aria-label={active?.label || "Language"}
                >
                    <span className={styles.flag}>{active?.flag}</span>
                    <span className={styles.code}>{active?.code?.toUpperCase()}</span>
                </button>

                {open && (
                    <ul
                        className={styles.menu}
                        role="listbox"
                        aria-label="Languages"
                    >
                        {safeLanguages.map(({ code, label, flag }) => {
                            const isActive = code === activeCode;
                            return (
                                <li key={code}>
                                    <button
                                        type="button"
                                        className={[
                                            styles.menuItem,
                                            isActive ? styles.menuItemActive : null,
                                        ].filter(Boolean).join(" ")}
                                        onClick={() => {
                                            setOpen(false);
                                            if (!isActive) handleChange(code);
                                        }}
                                        aria-label={label}
                                        aria-current={isActive ? "true" : undefined}
                                    >
                                        <span className={styles.flag}>{flag}</span>
                                        <span className={styles.menuLabel}>{label}</span>
                                        {isActive && <span className={styles.check}>✓</span>}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </div>
        );
    }

    // inline mode — a row of buttons, one per language
    return (
        <div className={styles.root} {...restProps}>
            {safeLanguages.map(({ code, label, flag }) => {
                const isActive = code === activeCode;
                return (
                    <button
                        key={code}
                        type="button"
                        className={[
                            styles.button,
                            isActive ? styles.active : styles.inactive,
                            disabled && styles.disabled,
                        ].filter(Boolean).join(" ")}
                        onClick={() => !disabled && handleChange(code)}
                        aria-label={label}
                        aria-current={isActive ? "true" : undefined}
                        disabled={disabled}
                    >
                        <span className={styles.flag}>{flag}</span>
                        <span className={styles.code}>{code.toUpperCase()}</span>
                    </button>
                );
            })}
        </div>
    );
}

export default LanguageSwitch;
