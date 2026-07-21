import Stories from "./Stories";
import { ConfigProvider, LanguageProvider } from "@/providers";
import { translations } from "@/config";

const withProviders = (Story) => (
    <ConfigProvider>
        <LanguageProvider defaultLocale="ti" translations={translations}>
            <Story />
        </LanguageProvider>
    </ConfigProvider>
);

export default {
    title: "Story/Stories",
    component: Stories,
    decorators: [withProviders],
    parameters: {
        layout: "fullscreen",
    },
};

export const Default = {};
