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

export type GiveUpArgs = {
  gameId: bigint
}

export type GiveUpFnParams = {
  publicClient: PublicClient | undefined
  address: Address | undefined
  config: Config
  args: GiveUpArgs
}

const giveUpMutation = async ({
  publicClient,
  address,
  config,
  args,
}: GiveUpFnParams) => {
  if (!address || !publicClient) {
    throw new Error(NO_WALLET_CONNECTED)
  }

  const { gameId } = args

  const txHash = await writeContract(config, {
    address: DEFAULT_CONTRACT_ADDRESS,
    abi: chessGameABI,
    functionName: "offerDraw",
    args: [gameId],
  })

  const txReceipt = await publicClient.waitForTransactionReceipt({
    hash: txHash,
    confirmations: 1,
  })

  if (txReceipt.status === "reverted") {
    throw new Error(TRANSACTION_REVERTED)
  }

  return txReceipt
}

export const useGiveUp = () => {
  const publicClient = usePublicClient()
  const config = useConfig()
  const { address } = useAccount()

  return useMutation({
    mutationFn: (args: GiveUpArgs) =>
      giveUpMutation({
        publicClient,
        address,
        config,
        args,
      }),
  })
}
