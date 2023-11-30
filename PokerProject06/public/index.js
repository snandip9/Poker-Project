class Deck {
    constructor(){
        this.cards = [];
        this.initializeDeck();
    }

    initializeDeck() {
        let suits = ["Hearts", "Diamonds", "Clubs", "Spades"];
        let values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

        for (let suit of suits) {
            for (let value of values) {
                this.cards.push({ value: value, suit: suit });
            }
        }
    }

    shuffleDeck() {
        for (let i = this.cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
        }
    }

    dealInitialCards(numCards) {
        this.shuffleDeck();
        const dealtCards = [];

        for (let i = 0; i < numCards; i++) {
            dealtCards.push(this.cards.pop()); // Draw cards from the end of the deck
        }

        return dealtCards;
    }
}


class Pot{
    constructor(){
    this.potamount = 0;}

    addToPot(amount) {
        this.potamount += amount;
    }


}


class Community extends Deck {
    constructor() {
        super();
        this.communityCards = [];
        this.count = 0;
      }

      addCommunityCard() {
        if (this.count === 0) {
            for (let i = 0; i < 3; i++) {
              this.communityCards.push(this.cards.pop());
            }
            this.count++;
        }
        else if (this.count > 0 && this.count < 3) {
          this.communityCards.push(this.cards.pop());
          this.count++;
        } else {
          console.log("All community cards already revealed.");
        }
        return this.communityCards;
      }
}



class Player{

        constructor(name, pot){
        this.name = name;
        this.hand = [];
        this.action = false;
        this.chips = 500;
        this.pot = pot;
        this.folded = false;
        const playerNumber = parseInt(name.split(' ')[1]);
        this.moneyElement = document.getElementById(`player${playerNumber}-money`)
    }

    updateChipsDisplay() {
        this.moneyElement.textContent = this.chips;
    }
    
    

    receiveCards(cards) {
        this.hand.push(...cards); // Add received cards to the player's hand
        this.updateChipsDisplay();
    }

    bet(amount){
        if(amount <= this.chips && amount > 0){
            // Deduct the bet amount from the player's chips
            this.chips -= amount;
            this.action = true;
            console.log(`${this.name} bets ${amount} chips.`);
            this.pot.addToPot(amount);
            updatePotDisplay(this.pot.potamount);
            this.updateChipsDisplay();
            this.folded = false;
            this.updateChipsDisplay();
            
        } else {
            console.log(`${this.name} cannot bet ${amount} chips. Insufficient funds or invalid bet amount.`);
        }
    }

    fold(){

        this.action = true
        this.folded = true

    }

    check(){

        this.action = true
        this.folded = false

    }

    raise(){

        this.action = true
        this.folded = false

    }
}


class Round extends Community {
    constructor() {
        super();
        this.roundnum = 1;
        this.playernum = 0;
        this.players = []; // You need to have an array to hold player objects
    }

    addPlayer(player) {
        this.players.push(player);
    }

    checkPlayerAction() {
        this.playernum = 0;

        for (let player of this.players) {
            if (player.action) {
                this.playernum++;
            }
        }

        if (this.playernum === this.players.length) {
            this.roundnum++;
            this.turn();
        }

        // You can add logic for different rounds here
        if (this.roundnum === 2) {
            // Logic for round 2
        }

        if (this.roundnum === 3) {
            // Logic for round 3
        }
    }
}


window.onload = function() {

    initializeGame();
}


function displayCommunityCards(commdict) {
    for (let i = 0; i < commdict.length; i++) {
        const cardElement = document.getElementById(`community-card-${i + 1}`);
 
        if (!cardElement) {
            console.error(`Card element with id community-card-${i + 1} not found`);
            continue;
        }
 
        cardElement.textContent = `${commdict[i].value} ${getSuitSymbol(commdict[i].suit)}`;
    }
}

function initializeGame() {
    let community = new Community();
    let round = new Round(); // Create a new instance of Round
    // Call the function to update the HTML with the flopped community cards
    //flop
    displayCommunityCards(community.addCommunityCard());
    //turn
    displayCommunityCards(community.addCommunityCard());
    //river
    displayCommunityCards(community.addCommunityCard());
}







function getSuitSymbol(suit) {
    switch (suit) {
        case "Hearts":
            return "\u2665";
        case "Diamonds":
            return "\u2666";
        case "Clubs":
            return "\u2663";
        case "Spades":
            return "\u2660";
        default:
            return "";
    }
}




let newPot = new Pot();
let deck = new Deck();
let player1 = new Player("Player 1", newPot);
let player2 = new Player("Player 2", newPot);
let player3 = new Player("Player 3", newPot);

// Deal initial cards to each player
const numCardsToDeal = 5; // You can adjust the number of cards dealt
player1.receiveCards(deck.dealInitialCards(numCardsToDeal));
player2.receiveCards(deck.dealInitialCards(numCardsToDeal));
player3.receiveCards(deck.dealInitialCards(numCardsToDeal));

// Display each player's hand
console.log(player1.hand);
console.log(player2.hand);
console.log(player3.hand);
function updatePotDisplay(amount) {
    document.getElementById('pot').textContent = amount; // Update the pot display
}

player1.bet(300);
console.log(newPot.potamount);
console.log(player1.chips)

