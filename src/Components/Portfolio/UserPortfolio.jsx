// src/Components/Portfolio/UserPortfolio.jsx
import { useParams } from "react-router-dom";
import Homee from "../Pages/Homee";

const UserPortfolio = () => {
  const { username } = useParams();
  return (
    <>
      <Homee username={username} />
      {/* <h1>you have to pay first for this portfolio</h1> */}
    </>
  );
};

export default UserPortfolio;