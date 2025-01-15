import { Box, Typography } from "@mui/material"
import { styled } from "@mui/material/styles"

export const Container = styled(Box)(() => ({
  height: "100vh",
  overflow: "hidden",
  position: "relative",
  justifyContent: "center",
  alignItems: "center",
  display: "flex",
  ":after": {
    content: "''",
    position: "absolute",
    backgroundColor: "#F2F2F2",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: "url(/bg.png)",
    opacity: 0.2,
    zIndex: -1,
    transition: "opacity 0.5s ease-in-out, filter 0.5s ease-in-out",
    willChange: "opacity, filter",
    transform: "scale(1.1)",
    transformOrigin: "center",
    transformStyle: "preserve-3d",
  },
}))

export const WhitePaper = styled(Box)(() => ({
  position: "relative",
  backgroundColor: "#fff",
  width: "90%",
  maxWidth: "1000px",
  minHeight: "75vh",
  borderRadius: "24px",
  margin: "0 auto",
  display: "flex",
  padding: "60px",
  flexDirection: "column",
  gap: "24px",
  textAlign: "center",
}))

export const MainContainer = styled(Box)(() => ({
  display: "flex",
  gap: "32px",
  padding: "0 20px",
}))

export const LogoContainer = styled(Box)(() => ({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-end",
  justifyContent: "center",
  gap: "16px",
}))

export const LeadersContainer = styled(Box)(() => ({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: "16px",
}))

export const LeadersTitle = styled(Typography)(() => ({
  fontSize: "24px",
  fontWeight: "600",
  letterSpacing: "0.28px",
}))

export const LeadersTier = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  fontSize: "14px",
  width: "100%",
  color: "#A7A7A7",
}))

export const Tier = styled(Box)(() => ({
  display: "flex",
  width: "100%",
  justifyContent: "space-between",
}))

export const Title = styled(Typography)(() => ({
  fontSize: "32px",
  fontWeight: "600",
  letterSpacing: "0.28px",
}))

export const Description = styled(Typography)(() => ({
  color: "#666",
  fontSize: "16px",
  fontWeight: "400",
  letterSpacing: "0.28px",
}))

export const DeployedText = styled(Typography)(() => ({
  color: "#A7A7A7",
  fontSize: "14px",
  fontWeight: 400,
  letterSpacing: "0.16px",
}))

export const ButtonsContainer = styled(Box)(({ theme }) => ({
  gap: "18px",
  display: "flex",
  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
  },
}))
