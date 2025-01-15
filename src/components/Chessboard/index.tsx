import { useCallback, useEffect, useRef, useState } from "react"

import { Box, Button, Typography } from "@mui/material"
import { Chessground } from "chessground"
import type { Api } from "chessground/api"
import "./chessground.base.css"
import "./chessground.brown.css"
import "./chessground.cburnett.css"
import { useAccount } from "wagmi"

import { DEFAULT_AI_ADDRESS, SQUARES } from "@/shared/config/consts.ts"
import { useChessGame } from "@/shared/context"
import { useGiveUp } from "@/shared/hooks/useGiveUp"
import { useMakeMove } from "@/shared/hooks/useMakeMove"
import { useStartNewGame } from "@/shared/hooks/useStartNewGame"
import { useWatchAiMove } from "@/shared/hooks/useWathAiMove"

const toDests = (chess: any) => {
  const dests = new Map()
  SQUARES.forEach((square) => {
    const moves = chess.moves({ square, verbose: true })
    if (moves.length) {
      dests.set(
        square,
        moves.map((move: any) => move.to),
      )
    }
  })
  return dests
}

function cleanMove(move: string) {
  return move.replace("+", "").replace("#", "")
}

const Chessboard = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const chessgroundRef = useRef<Api | null>(null)
  const { address } = useAccount() // useGiveUp

  const {
    gameId,
    setGameId,
    chess,
    aiMoveNumber,
    setAiMoveNumber,
    fen,
    setFen,
    isFinishedGame,
    winnerAdress,
  } = useChessGame()
  const [message, setMessage] = useState("Create game to start playing")
  const { mutateAsync: gamerMove, isPending: isGamerMoveSubmitting } =
    useMakeMove()
  const { mutateAsync: giveUp, isPending: isGiveUpSubmitting } = useGiveUp()

  const {
    mutateAsync: startNewGame,
    isPending: isStartNewGameSubmitting,
    data: newGameId,
  } = useStartNewGame()
  const isStart = !gameId || (isFinishedGame && winnerAdress)

  useEffect(() => {
    if (newGameId) {
      setGameId(BigInt(newGameId))
    }
    if (isFinishedGame && winnerAdress) {
      const winnerText = winnerAdress === address ? "You Win!" : "You lose"
      setMessage(winnerText)
    }
  }, [newGameId, isFinishedGame, winnerAdress])

  const submitMove = async (from: string, to: string) => {
    if (isGamerMoveSubmitting) {
      return
    }
    try {
      setMessage("Submitting your move...")
      const move = chess.move({ from, to })
      setFen(chess.fen())
      const receipt = await gamerMove({
        gameId,
        move: cleanMove(move.san),
      })

      if (receipt) {
        setAiMoveNumber(aiMoveNumber + 1)
        setMessage("Wait until AI make it's move")
      } else {
        chess.undo()
        setFen(chess.fen())
        setMessage("Transaction failed.")
      }
    } catch (error) {
      chess.undo()
      setFen(chess.fen())
      setMessage("Error submitting move.")
      console.error(error)
    }
  }

  const submitGiveUp = async () => {
    if (isGiveUpSubmitting) {
      return
    }
    try {
      setMessage("Submitting drawing game...")
      const receipt = await giveUp({
        gameId,
      })
      if (receipt) {
        setMessage("Drawn game")
        chess.clear()
        setFen(chess.fen())
      } else {
        setMessage("Transaction failed.")
      }
    } catch (error) {
      setMessage("Error submitting drawing game.")
      console.error(error)
    }
  }

  const submitStartNewGame = async () => {
    if (isStartNewGameSubmitting) {
      return
    }
    try {
      setMessage("Create new game...")
      const receipt = await startNewGame({
        aiAddress: DEFAULT_AI_ADDRESS,
      })

      if (receipt) {
        setMessage("Make your move")
      } else {
        setMessage("Transaction failed.")
      }
    } catch (error) {
      setMessage("Error creating game.")
      console.error(error)
    }
  }

  const handleGamerMove = useCallback(
    async (_: Api, from: string, to: string) => {
      if (chess.turn() === "w") {
        await submitMove(from, to)
      }
    },
    [chess, submitMove],
  )

  const handleAiMove = useCallback(
    async (move: string) => {
      if (chess.turn() === "b") {
        chess.move(move)
        setFen(chess.fen())
        setMessage("Make your move")
      }
    },
    [chess],
  )

  useWatchAiMove(handleAiMove, aiMoveNumber, gameId, DEFAULT_AI_ADDRESS)

  useEffect(() => {
    console.log(containerRef.current, chess)
    if (containerRef.current) {
      const chessground = Chessground(containerRef.current, {
        fen,
        turnColor: chess.turn() === "w" ? "white" : "black",
        movable: {
          color: !isStart ? "white" : undefined,
          free: false,
          dests: toDests(chess),
          events: {
            after: (from, to) => handleGamerMove(chessground, from, to),
          },
        },
        highlight: {
          lastMove: true,
          check: true,
        },
        animation: {
          enabled: true,
          duration: 500,
        },
      })

      chessgroundRef.current = chessground

      return () => {
        chessground.destroy()
      }
    }
  }, [chess, handleGamerMove, fen])

  return (
    <Box sx={{ zIndex: 100 }}>
      {message && (
        <Box sx={{ pb: "32px" }}>
          <Typography
            variant="h6"
            sx={(theme) => ({
              fontSize: "28px",
              fontWeight: 600,
              letterSpacing: "0.28px",
              [theme.breakpoints.down("sm")]: {
                fontSize: "16px",
              },
            })}
          >
            {message}
          </Typography>
        </Box>
      )}
      <Box ref={containerRef} sx={{ width: 400, height: 400 }} />
      <Box display="flex" gap="18px" sx={{ mt: "32px" }}>
        {isStart ? (
          <Button onClick={submitStartNewGame}>Create New Game</Button>
        ) : (
          <Button onClick={submitGiveUp}>Give Up</Button>
        )}
        <Button
          variant="contained"
          color="secondary"
          onClick={() =>
            window.open("https://faucet.dev.thefluent.xyz/", "_blank")
          }
        >
          Get Test ETH
        </Button>
      </Box>
    </Box>
  )
}

export default Chessboard
