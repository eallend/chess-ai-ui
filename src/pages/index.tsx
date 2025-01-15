import { Route, Routes } from "react-router-dom"

import { Layout } from "@/components/Layout"
import { NavigationRoutes } from "@/shared/config/navigation"

import ChessboardPage from "./Chessboard"
import LeaderBoardPage from "./LeaderBoard"
import { NoMatch } from "./NoMatch"

export default function Pages() {
  return (
    <Routes>
      <Route path="/" element={<LeaderBoardPage />} />
      <Route element={<Layout />}>
        <Route path={NavigationRoutes.game} element={<ChessboardPage />} />
        <Route path="*" element={<NoMatch />} />
      </Route>
    </Routes>
  )
}
