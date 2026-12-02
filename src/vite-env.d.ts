/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** 'true' starts MSW browser mocks in dev (see src/mocks/msw.md) */
  readonly VITE_ENABLE_MOCKS?: 'true' | 'false'
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
