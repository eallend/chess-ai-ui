import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react"

import { Chess } from "chess.js"

import { useGameState } from "../hooks/useGameState"

const defaultChessContext = {
  gameId: BigInt("0"),
  fen: "",
  chess: new Chess(),
  aiMoveNumber: 0,
  setGameId: (_: bigint) => {},
  setChess: (_: any) => {},
  setFen: (_: string) => {},
  setAiMoveNumber: (_: number) => {},
  isFinishedGame: false,
  winnerAdress: "",
}

const ChessContext = createContext(defaultChessContext)

export const ChessProvider = ({ children }: { children: ReactNode }) => {
  const [gameId, setGameId] = useState(BigInt(0))
  const [chess, setChess] = useState(new Chess())
  const [fen, setFen] = useState(chess.fen())
  const [isFinishedGame, setIsFinished] = useState(false)
  const [winnerAdress, setWinner] = useState("")
  const [aiMoveNumber, setAiMoveNumber] = useState(0)
  const { isFinished, winner } = useGameState(gameId)

  useEffect(() => {
    const savedState = localStorage.getItem("chessGameState")
    const parsedState = savedState ? JSON.parse(savedState) : null
    if (parsedState) {
      const parsedGameId = parsedState.gameId
        ? BigInt(parsedState.gameId)
        : BigInt("0")
      setGameId(parsedGameId)
      setFen(parsedState.fen || "")
      setAiMoveNumber(parsedState.aiMoveNumber)
      if (parsedState.fen) {
        const restoredChess = new Chess(parsedState.fen)
        setChess(restoredChess)
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(
      "chessGameState",
      JSON.stringify({ gameId: BigInt(gameId).toString(), fen, aiMoveNumber }),
    )
  }, [gameId, fen, aiMoveNumber])

  useEffect(() => {
    setIsFinished(!!isFinished)
    setWinner(winner || "")
  }, [isFinished, winner])

  const contextValue = useMemo(
    () => ({
      gameId,
      setGameId,
      fen,
      setFen,
      chess,
      setChess,
      aiMoveNumber,
      setAiMoveNumber,
      isFinishedGame,
      winnerAdress,
    }),
    [],
  )

  return (
    <ChessContext.Provider value={contextValue}>
      {children}
    </ChessContext.Provider>
  )
}

export const useChessGame = () => useContext(ChessContext)
