import { createContext, useContext } from 'react';
import config from '@/config';
import { IS_DEV } from '@/config/env';

const isStorybook = Boolean(window.__STORYBOOK_ADDONS_CHANNEL__);
const setVarAllowed = IS_DEV || isStorybook;

export const ConfigContext = createContext({
  ...config,
  setVar: () => {
    if (!setVarAllowed) return;
    console.warn('setVar called outside a ConfigContext.Provider — this is a no-op.');
  },
});

export function useConfig() {
  return useContext(ConfigContext);
}