// src/App.js
import React, { useState, useEffect } from 'react';
import Card from './Card';

function App() {
  const initialChips = 200;

  const [pot, setPot] = useState(0);
  const [playerMoney, setPlayerMoney] = useState(initialChips);
  const [player2Money, setPlayer2Money] = useState(initialChips);
  const [player3Money, setPlayer3Money] = useState(initialChips);
  const [communityCards, setCommunityCards] = useState([]);
  const [playerCards, setPlayerCards] = useState([]);
  const [player2Cards, setPlayer2Cards] = useState([]);
  const [player3Cards, setPlayer3Cards] = useState([]);
  const [dealerIndex, setDealerIndex] = useState(0);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [betAmount, setBetAmount] = useState(0);

  useEffect(() => {
    if (currentPlayerIndex !== 0) {
      setTimeout(() => simulateOtherPlayerTurn(), 1000);
    }
  }, [currentPlayerIndex]);

  const simulateOtherPlayerTurn = () => {
    const remainingChips = getCurrentPlayerChips();
    const decision = decideAction(remainingChips);

    switch (decision) {
      case 'CALL':
        handleCall();
        break;
      case 'RAISE':
        handleRaise();
        break;
      case 'FOLD':
        handleFold();
        break;
      default:
        break;
    }
  };

  const getCurrentPlayerChips = () => {
    switch (currentPlayerIndex) {
      case 1:
        return player2Money;
      case 2:
        return player3Money;
      default:
        return 0;
    }
  };

  const decideAction = (remainingChips) => {
    const randomDecision = Math.random();
    const callThreshold = 0.7;
    const raiseProbability = 0.3;

    if (betAmount === 0 || randomDecision <= callThreshold) {
      return 'CALL';
    } else if (randomDecision <= callThreshold + raiseProbability && remainingChips >= betAmount * 2) {
      return 'RAISE';
    } else {
      return 'FOLD';
    }
  };

  const handleCall = () => {
    if (getCurrentPlayerChips() >= betAmount) {
      setPlayerMoney(getCurrentPlayerChips() - betAmount);
      setPot(pot + betAmount);
      nextPlayer();
    } else {
      console.log('Not enough money to call!');
    }
  };

  const handleRaise = () => {
    const raiseAmount = prompt(`Enter the raise amount (max: ${getCurrentPlayerChips()})`);
    const parsedRaiseAmount = parseInt(raiseAmount, 10);

    if (!isNaN(parsedRaiseAmount) && parsedRaiseAmount <= getCurrentPlayerChips()) {
      setPlayerMoney(getCurrentPlayerChips() - parsedRaiseAmount);
      setPot(pot + parsedRaiseAmount);
      setBetAmount(parsedRaiseAmount);
      nextPlayer();
    } else {
      console.log('Invalid raise amount or not enough money!');
    }
  };

  const handleFold = () => {
    console.log('Fold');
    resetBetAmount();
    nextPlayer();
  };

  const resetBetAmount = () => {
    setBetAmount(0);
  };

  const dealInitialCards = () => {
    const deck = createDeck();
    shuffleDeck(deck);

    setCommunityCards([]);
    setBetAmount(0);

    const smallBlindIndex = getNextPlayerIndex(dealerIndex);
    const bigBlindIndex = getNextPlayerIndex(smallBlindIndex);

    const playerInitialCards = dealHand(deck, 2);
    setPlayerCards(playerInitialCards);

    const player2InitialCards = dealHand(deck, 2);
    setPlayer2Cards(player2InitialCards);

    const player3InitialCards = dealHand(deck, 2);
    setPlayer3Cards(player3InitialCards);

    const communityInitialCards = dealHand(deck, 5);
    setCommunityCards(communityInitialCards);

    setDealerIndex(getNextPlayerIndex(dealerIndex));
    setCurrentPlayerIndex(getNextPlayerIndex(bigBlindIndex));
  };

  const nextPlayer = () => {
    const nextIndex = getNextPlayerIndex(currentPlayerIndex);
    setCurrentPlayerIndex(nextIndex);

    if (nextIndex === dealerIndex) {
      endRound();
    }
  };

  const endRound = () => {
    console.log('End of the round');

    setPlayerCards([]);
    setPlayer2Cards([]);
    setPlayer3Cards([]);
    setCommunityCards([]);

    resetBetAmount();
    dealInitialCards();
  };

  const getNextPlayerIndex = (currentIndex) => {
    return (currentIndex + 1) % 3;
  };

  const createDeck = () => {
    const SUITS = ['Hearts', 'Diamonds', 'Clubs', 'Spades'];
    const RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

    return SUITS.flatMap(suit => RANKS.map(rank => ({ suit, rank })));
  };

  const shuffleDeck = deck => {
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
  };

  const dealHand = (deck, numCards) => {
    return deck.splice(0, numCards);
  };

  return (
    <div className="App">
      <div className="pot-container">
        <p>Pot: ${pot}</p>
      </div>
      <div className="community-cards-container">
        <div>
          <p>Community Cards:</p>
          <div>
            {communityCards.map((card, index) => (
              <Card key={index} rank={card.rank} suit={card.suit} />
            ))}
          </div>
        </div>
      </div>
      <div className="player-cards-container">
        <div className="player1-cards">
          <p>Player 1's Cards:</p>
          <div>
            {player2Cards.map((card, index) => (
              <Card key={index} rank={card.rank} suit={card.suit} />
            ))}
          </div>
          <p>Chips: ${player2Money}</p>
        </div>
        <div className="user-cards">
          <p>Your Cards:</p>
          <div>
            {playerCards.map((card, index) => (
              <Card key={index} rank={card.rank} suit={card.suit} />
            ))}
          </div>
          <p>Chips: ${playerMoney}</p>
        </div>
        <div className="player2-cards">
          <p>Player 2's Cards:</p>
          <div>
            {player3Cards.map((card, index) => (
              <Card key={index} rank={card.rank} suit={card.suit} />
            ))}
          </div>
          <p>Chips: ${player3Money}</p>
        </div>
      </div>
      <div>
        <button onClick={dealInitialCards}>Deal Initial Cards</button>
      </div>
    </div>
  );
}

export default App;
