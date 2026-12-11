export type Folded = boolean

declare module 'claude-code' {
  interface PluginState {
    'skill-buttons': { isFolded: boolean }
  }
}
