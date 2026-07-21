import { ConfigContext } from './ConfigContext';
import config from '@/config';

export function ConfigProvider({ children }) {
  return (
    <ConfigContext.Provider value={{ ...config, status: 'ready' }}>
      {children}
    </ConfigContext.Provider>
  );
}
