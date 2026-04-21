import type { ConfigContext, ExpoConfig } from "expo/config";

type AppEnv = "production" | "test";

type BackendConfig = {
  apiBaseUrl: string;
  webBaseUrl: string;
};

const backendConfigMap: Record<AppEnv, BackendConfig> = {
  production: {
    apiBaseUrl: "https://api.example.com",
    webBaseUrl: "https://www.example.com",
  },
  test: {
    apiBaseUrl: "https://test-api.example.com",
    webBaseUrl: "https://test.example.com",
  },
};

export const getAppEnv = (): AppEnv => {
  return process.env.APP_ENV === "production" ? "production" : "test";
};

export const getBackendConfig = (): BackendConfig => {
  return backendConfigMap[getAppEnv()];
};

export default ({ config }: ConfigContext): ExpoConfig => {
  const baseConfig = config as ExpoConfig;

  return {
    ...baseConfig,
    extra: {
      ...baseConfig.extra,
      appEnv: getAppEnv(),
      backendConfig: getBackendConfig(),
    },
  };
};
