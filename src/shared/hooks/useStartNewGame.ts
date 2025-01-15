import { useMutation } from "@tanstack/react-query"
import type { Address, PublicClient } from "viem"
import { useAccount, useConfig, usePublicClient } from "wagmi"
import type { Config } from "wagmi"
import { writeContract } from "wagmi/actions"

import {
  NO_WALLET_CONNECTED,
  TRANSACTION_REVERTED,
} from "@/shared/hooks/errors"

import { chessGameABI } from "../config/abi/ChessGame.ABI"
import { DEFAULT_CONTRACT_ADDRESS } from "../config/consts"

export type StartNewGameArgs = {
  aiAddress: Address
}

export type StartNewGameFnParams = {
  publicClient: PublicClient | undefined
  address: Address | undefined
  config: Config
  args: StartNewGameArgs
}

const startNewGameMutation = async ({
  publicClient,
  address,
  config,
  args,
}: StartNewGameFnParams) => {
  if (!address || !publicClient) {
    throw new Error(NO_WALLET_CONNECTED)
  }

  const { aiAddress } = args

  const txHash = await writeContract(config, {
    address: DEFAULT_CONTRACT_ADDRESS,
    abi: chessGameABI,
    functionName: "createGame",
    args: [address, aiAddress],
  })

  const txReceipt = await publicClient.waitForTransactionReceipt({
    hash: txHash,
    confirmations: 1,
  })

  if (txReceipt.status === "reverted") {
    throw new Error(TRANSACTION_REVERTED)
  }

  return txReceipt.logs[0].data
}

export const useStartNewGame = () => {
  const publicClient = usePublicClient()
  const config = useConfig()
  const { address } = useAccount()

  return useMutation({
    mutationFn: (args: StartNewGameArgs) =>
      startNewGameMutation({
        publicClient,
        address,
        config,
        args,
      }),
  })
}
