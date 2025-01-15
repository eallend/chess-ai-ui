import {
  Typography,
  useMediaQuery,
  useTheme,
  Button as MuiButton,
} from "@mui/material"
import { useAccount, useConnect } from "wagmi"

import { useNavigateWithConnectionStatus } from "@/shared/hooks"

import {
  Container,
  WhitePaper,
  Title,
  Description,
  ButtonsContainer,
  DeployedText,
  MainContainer,
  LogoContainer,
  LeadersContainer,
  LeadersTitle,
  LeadersTier,
  Tier,
} from "./styles"

export default function LeaderBoardPage() {
  const account = useAccount()
  const theme = useTheme()
  const { connectors, connectAsync, error } = useConnect()
  useNavigateWithConnectionStatus()
  const tablet = useMediaQuery(theme.breakpoints.down("sm"))

  const handleConnectClick = async () => {
    const connector = connectors.find((c) => c.name === "MetaMask")

    if (connector) {
      await connectAsync({ connector })
    }
  }

  const handleGetEthClick = () => {
    window.open("https://faucet.dev.thefluent.xyz/", "_blank")
  }

  return (
    <Container>
      <WhitePaper>
        <MainContainer>
          <LogoContainer>
            <img
              src="/ChessImage.svg"
              style={{ maxWidth: 200, width: "inherit" }}
              alt="chess-image"
            />
            <Title>Chess AI</Title>
            <Description>Connect wallet to unlock chess puzzels</Description>
          </LogoContainer>
          <LeadersContainer>
            <LeadersTitle>Leaders</LeadersTitle>
            <LeadersTier>
              <Tier>
                <span>#1</span> <span>0x34f19348f</span>
              </Tier>
              <Tier>
                <span>#2</span> <span>0x34f19348f</span>
              </Tier>
              <Tier>
                <span>#3</span> <span>0x34f19348f</span>
              </Tier>
              <Tier>
                <span>#4</span> <span>0x34f19348f</span>
              </Tier>
              <Tier>
                <span>#6</span> <span>0x34f19348f</span>
              </Tier>
              <Tier>
                <span>#7</span> <span>0x34f19348f</span>
              </Tier>
              <Tier>
                <span>#8</span> <span>0x34f19348f</span>
              </Tier>
              <Tier>
                <span>#9</span> <span>0x34f19348f</span>
              </Tier>
              <Tier>
                <span>#10</span> <span>0x34f19348f</span>
              </Tier>
            </LeadersTier>
          </LeadersContainer>
        </MainContainer>

        <ButtonsContainer>
          <MuiButton
            sx={{ flex: 1 }}
            onClick={handleGetEthClick}
            color="secondary"
            variant="contained"
            size={tablet ? "small" : "medium"}
          >
            GET TEST ETH
          </MuiButton>

          <MuiButton
            sx={{ flex: 1 }}
            variant="contained"
            size={tablet ? "small" : "medium"}
            disabled={
              account.status === "connected" ||
              account.status === "reconnecting"
            }
            onClick={handleConnectClick}
          >
            CONNECT WALLET
          </MuiButton>
        </ButtonsContainer>

        {error && (
          <Typography
            variant="h6"
            className="message"
            sx={{ color: "#38C9FF", fontSize: 22, mt: "12px" }}
          >
            {error.message}
          </Typography>
        )}
        <DeployedText>Deployed on the Fluent Developer Preview</DeployedText>
      </WhitePaper>
    </Container>
  )
}
