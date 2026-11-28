import { useNavigate } from "react-router-dom";
import { ClayGameStage } from "@/components/clay/ClayGameStage";

/** /clay — the claymation game, full screen over the TELOS layout. */
export default function ClayGamePage() {
  const navigate = useNavigate();
  return <ClayGameStage onExit={() => navigate("/")} eyebrow="A TELOS stop-motion short" />;
}
