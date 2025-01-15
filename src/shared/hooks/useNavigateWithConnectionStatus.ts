import { useEffect } from "react"

import { useNavigate } from "react-router-dom"
import { useAccount } from "wagmi"

import { NavigationRoutes } from "@/shared/config/navigation"

export const useNavigateWithConnectionStatus = () => {
  const account = useAccount()
  const navigate = useNavigate()

  const options = {
    replace: true,
  }
  useEffect(() => {
    if (!account.isConnected) {
      navigate(NavigationRoutes.main)
    } else {
      const to = NavigationRoutes.game
      navigate(to, options)
    }
  }, [account.isConnected, navigate])
}
