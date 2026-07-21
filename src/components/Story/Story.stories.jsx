import Story from "./Story";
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
    title: "Story/Story",
    component: Story,
    decorators: [withProviders],
};

export const Default = {};
