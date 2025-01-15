import { Box } from "@mui/material"

import Chessboard from "@/components/Chessboard"
import { ChessProvider } from "@/shared/context"
import { useNavigateWithConnectionStatus } from "@/shared/hooks"

function ChessboardPage() {
  useNavigateWithConnectionStatus()

  return (
    <ChessProvider>
      <Box
        sx={{
          position: "relative",
          backgroundColor: "#fff",
          width: "90%",
          maxWidth: "874px",
          minHeight: "75vh",
          borderRadius: "24px",
          margin: "auto",
          display: "flex",
          padding: "40px",
          flexDirection: "column",
          gap: "42px",
          textAlign: "center",
          justifyItems: "center",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: "90%",
            borderRadius: "20px",
            margin: "0 auto",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              mt: 2,
            }}
          >
            <Chessboard />
          </Box>
        </Box>
      </Box>
    </ChessProvider>
  )
}

export default ChessboardPage
