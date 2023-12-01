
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
            dealtCards.push(this.cards.pop()); 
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

      shuffleDeck() {
        for (let i = this.communityCards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.communityCards[i], this.communityCards[j]] = [this.communityCards[j], this.communityCards[i]];
        }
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
        this.actioncounter = 0;
        this.betamount = 0;
        const playerNumber = parseInt(name.split(' ')[1]);
        this.moneyElement = document.getElementById(`player${playerNumber}-money`)
    }

    updateChipsDisplay() {
        this.moneyElement.textContent = this.chips;
    }
    
    

    receiveCards(cards) {
        this.hand.push(...cards); 
        this.updateChipsDisplay();
    }

    bet(amount){
        if(amount <= this.chips && amount > 0){
            
            this.chips -= amount;
            this.action = true;
            this.pot.addToPot(amount);
            updatePotDisplay(this.pot.potamount);
            this.updateChipsDisplay();
            this.folded = false;
            this.betamount = amount;
            this.updateChipsDisplay();
            this.actioncounter += 1
            console.log(`player bets ${amount}`)
            
        } else {
            console.log(`${this.name} cannot bet ${amount} chips. Insufficient funds or invalid bet amount.`);
        }
    }

    fold(){

        this.action = true
        this.folded = true
        this.actioncounter +=1;
        console.log("player has folded")

    }

    check(){
        this.chips -= this.betamount;
        this.action = true
        this.folded = false
        this.pot.addToPot(this.betamount);
        updatePotDisplay(this.pot.potamount);
        this.updateChipsDisplay();
        this.actioncounter += 1
        console.log("player has checked")

    }

    raise(amount){
        if((amount <= this.chips) && (amount > 0) && (amount > this.betamount)){
            this.chips -= amount;
            this.action = true;
            console.log(`${this.name} raises ${amount} chips.`);
            this.pot.addToPot(amount);
            updatePotDisplay(this.pot.potamount);
            this.updateChipsDisplay();
            this.folded = false;
            this.betamount = amount;
            this.updateChipsDisplay();
            this.actioncounter += 1
        }
        else{
            console.error(`this ${amount} is less than the bet amount: ${this.betamount}`)
        }

    }
}


window.onload = function() {

    initializeGame();
}


function displayCommunityCards(commdict) {
    for (let i = 0; i < 3; i++) {
        const cardElement = document.getElementById(`community-card-${i + 1}`);
 
        if (!cardElement) {
            console.error(`Card element with id community-card-${i + 1} not found`);
            continue;
        }
 
        cardElement.textContent = `${commdict[i].value} ${getSuitSymbol(commdict[i].suit)}`;
    }
}





function displayPlayerCards(playerCards) {
    for (let i = 0; i < playerCards.length; i++) {
        const player1CardElement = document.getElementById(`player1-card-${i + 1}`);
        player1CardElement.textContent = `${playerCards[i].value} ${getSuitSymbol(playerCards[i].suit)}`;
      
    }
}




function initializeGame() {
    let community = new Community();
    displayCommunityCards(community.addCommunityCard());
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



const betButton = document.getElementById('betButton');
const inputContainer = document.getElementById('inputContainer'); 

document.addEventListener('DOMContentLoaded', function() {
   
    const betButton = document.getElementById('betButton');
    const inputContainer = document.getElementById('inputContainer');

    betButton.addEventListener('click', function() {
            const inputField = document.createElement('input');
            inputField.setAttribute('type', 'number');
            inputField.setAttribute('placeholder', 'Enter bet amount');
            
          
            const submitButton = document.createElement('button');
            submitButton.textContent = 'Submit';
        
            
            submitButton.addEventListener('click', function() {
                const betAmount = parseInt(inputField.value);
                player1.bet(betAmount);
                inputContainer.removeChild(inputField); 
                inputContainer.removeChild(submitButton); 
            });
        
           
            inputContainer.appendChild(inputField);
            inputContainer.appendChild(submitButton);
        });
    });



const raiseButton = document.getElementById('raiseButton');
    document.addEventListener('DOMContentLoaded', function() {
        
        const raiseButton = document.getElementById('raiseButton');
        const inputContainer = document.getElementById('inputContainer');
    
        raiseButton.addEventListener('click', function() {
                const inputField = document.createElement('input');
                inputField.setAttribute('type', 'number');
                inputField.setAttribute('placeholder', 'Enter bet amount');
                
               
                const submitButton = document.createElement('button');
                submitButton.textContent = 'Submit';
            
                
                submitButton.addEventListener('click', function() {
                    const betAmount = parseInt(inputField.value);
                    player1.raise(betAmount);
                    inputContainer.removeChild(inputField); 
                    inputContainer.removeChild(submitButton); 
                });
            
                
                inputContainer.appendChild(inputField);
                inputContainer.appendChild(submitButton);
            });
        });

const otherButtons = document.querySelectorAll('button:not(#foldButton)');
const foldButton = document.getElementById('foldButton');
    document.addEventListener('DOMContentLoaded', function() {
            const foldButton = document.getElementById('foldButton');
            const inputContainer = document.getElementById('inputContainer');
        
            foldButton.addEventListener('click', function() {
                player1.fold()
                inputContainer.textContent = 'You have Folded';
                inputContainer.style.color = 'red';
                otherButtons.forEach(button => {
                    button.disabled = true;});
            });})

const checkButton = document.getElementById('checkButton');
    document.addEventListener('DOMContentLoaded', function() {
    const checkButton = document.getElementById('checkButton');
                
    checkButton.addEventListener('click', function() {
        player1.check()
});})



let newPot = new Pot();
let deck = new Deck();
let player1 = new Player("Player 1", newPot);
let player2 = new Player("Player 2", newPot);
let player3 = new Player("Player 3", newPot);

// Deal initial cards to each player
const numCardsToDeal = 2; // You can adjust the number of cards dealt
player1.receiveCards(deck.dealInitialCards(numCardsToDeal));
player2.receiveCards(deck.dealInitialCards(numCardsToDeal));
player3.receiveCards(deck.dealInitialCards(numCardsToDeal));
displayPlayerCards(player1.hand);
// Display each player's hand
console.log(player1.hand);
console.log(player2.hand);
console.log(player3.hand);
function updatePotDisplay(amount) {
    document.getElementById('pot').textContent = amount; // Update the pot display
}

