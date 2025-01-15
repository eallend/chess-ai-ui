import { Address } from "viem"
import { useWatchContractEvent } from "wagmi"

import { useGameState } from "./useGameState"
import { chessGameABI } from "../config/abi/ChessGame.ABI"
import { DEFAULT_CONTRACT_ADDRESS } from "../config/consts"

export const useWatchAiMove = (
  onEvent: (move: string) => Promise<void>,
  aiMoveNumber: number,
  currentGameId: bigint,
  AIAdress: Address,
) => {
  const { moveCount } = useGameState(currentGameId)

  useWatchContractEvent({
    address: DEFAULT_CONTRACT_ADDRESS,
    abi: chessGameABI,
    eventName: "MoveMade",
    onLogs: (logs) => {
      const decodedLogs = logs.map((log) => {
        const { gameId, player, move } = log.args
        return { gameId, player, move }
      })

      const filteredLogs = decodedLogs.filter(
        (log) => log.gameId === currentGameId,
      )

      if (filteredLogs.length > 0) {
        const { player, move } = filteredLogs[filteredLogs.length - 1]

        if (moveCount === BigInt(aiMoveNumber) && player === AIAdress && move) {
          onEvent(move)
        }
      }
    },
  })
}
