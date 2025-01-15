import { WagmiProvider } from "@fluent.xyz/sdk-core"

// eslint-disable-next-line react/display-name
export const withWagmi = (component: () => React.ReactNode) => () => (
  <WagmiProvider>{component}</WagmiProvider>
)
