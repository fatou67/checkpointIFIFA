import React from "react";
import { Card } from "react-bootstrap";
import "./Player.css"; // tu vas créer ce fichier juste après

const Player = ({
  name = "Unknown",
  team = "Unknown",
  nationality = "Unknown",
  jerseyNumber = 0,
  age = 0,
  imageUrl = "https://via.placeholder.com/200x250.png?text=No+Image",
}) => {
  return (
    <Card className="player-card">
      <Card.Img variant="top" src={imageUrl} alt={name} className="player-image" />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Team:</strong> {team} <br />
          <strong>Nationality:</strong> {nationality} <br />
          <strong>Jersey Number:</strong> {jerseyNumber} <br />
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default Player;
