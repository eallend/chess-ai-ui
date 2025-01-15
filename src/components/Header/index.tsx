import { useState } from "react"

import {
  Header as HeaderUI,
  useCurrentNetworkStatus,
  ProfileDialog,
  ConnectWalletDialog,
  ConnectButton,
} from "@fluent.xyz/fluent-ui"
import { useAccount, useConnect, useDisconnect, useSwitchChain } from "wagmi"

export const Header = () => {
  const { address, isConnected } = useAccount()
  const { isWrongNetwork } = useCurrentNetworkStatus()
  const [open, setOpen] = useState(false)
  const { connectors, connect } = useConnect()
  const { disconnect } = useDisconnect()
  const { switchChain } = useSwitchChain()

  const buttonRender = (
    <ConnectButton
      open={open}
      setOpen={setOpen}
      address={address}
      isConnected={isConnected}
      isWrongNetwork={isWrongNetwork}
      profileDialog={ProfileDialog}
      connectors={connectors}
      connect={connect}
      disconnect={disconnect}
      switchChain={switchChain}
      connectWalletDialog={ConnectWalletDialog}
    />
  )

  return (
    <HeaderUI
      icon={
        <img src="/ChessImage.svg" style={{ maxWidth: 30 }} alt="chess-image" />
      }
      name="Chess Puzzle"
      button={buttonRender}
    />
  )
}
