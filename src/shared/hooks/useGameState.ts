import { useContractRead } from "wagmi"

import { chessGameABI } from "../config/abi/ChessGame.ABI"
import { DEFAULT_CONTRACT_ADDRESS } from "../config/consts"

export const useGameState = (gameId: bigint) => {
  const { data: gameState } = useContractRead({
    address: DEFAULT_CONTRACT_ADDRESS,
    abi: chessGameABI,
    functionName: "getGame",
    args: [gameId],
  })

  const { data: moves } = useContractRead({
    address: DEFAULT_CONTRACT_ADDRESS,
    abi: chessGameABI,
    functionName: "getMoves",
    args: [gameId],
  })

  return {
    ...gameState,
    moves,
  }
}
