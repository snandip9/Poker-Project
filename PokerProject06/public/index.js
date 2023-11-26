document.addEventListener("DOMContentLoaded", function () {
    let pot = 0;
    let player1Money = 200;
    let player2Money = 200;
    let userMoney = 200;
    let communityCards = [];
    let player1Cards = [];
    let player1Suits = [];
    let player2Cards = [];
    let player2Suits = [];
    let userCards = [];
    let userSuits = [];
    let dealerIndex = 0;
    let currentPlayerIndex = 0;
    let betAmount = 0;

    let suits = ["Hearts", "Diamonds", "Clubs", "Spades"];
    let values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
    let deck = [];

    for (let suit of suits) {
        for (let value of values) {
            deck.push({ value: value, suit: suit });
        }
    }

    function shuffleDeck(deck) {
        for (let i = deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [deck[i], deck[j]] = [deck[j], deck[i]];
        }
    }

    function getRandomSuit() {
        const suits = ["heart", "diamond", "club", "spade"];
        const randomIndex = Math.floor(Math.random() * suits.length);
        return suits[randomIndex];
    }

    function randomCard(deck) {
        let index = Math.floor(Math.random() * deck.length);
        return deck.splice(index, 1)[0];
    }

    function dealInitialCards() {
        shuffleDeck(deck);

        // Deal two cards to each player
        player1Cards.push(randomCard(deck));
        player1Suits.push(getRandomSuit());
        player1Cards.push(randomCard(deck));
        player1Suits.push(getRandomSuit());

        player2Cards.push(randomCard(deck));
        player2Suits.push(getRandomSuit());
        player2Cards.push(randomCard(deck));
        player2Suits.push(getRandomSuit());

        userCards.push(randomCard(deck));
        userSuits.push(getRandomSuit());
        userCards.push(randomCard(deck));
        userSuits.push(getRandomSuit());

        // Deal five community cards
        for (let i = 1; i <= 5; i++) {
            const card = randomCard(deck);
            const suit = getRandomSuit();
            communityCards.push({ ...card, suit });
        }

        // Update the players' cards and suits
        updatePlayerCards("player1", player1Cards, player1Suits);
        updatePlayerCards("user", userCards, userSuits);
        updatePlayerCards("player2", player2Cards, player2Suits);
        updateCommunityCards();

        document.getElementById('dealButton').removeEventListener('click', dealInitialCards);
    }

    function updateCommunityCards() {
        for (let i = 0; i < communityCards.length; i++) {
            const cardElement = document.getElementById(`community-card-${i + 1}`);

            if (cardElement) {
                cardElement.classList.add("card", communityCards[i].suit);
                cardElement.textContent = `${communityCards[i].value} ${getSuitSymbol(communityCards[i].suit)}`;
            } else {
                console.error(`Card element not found for community-card-${i + 1}`);
            }
        }
    }


    function getSuitSymbol(suit) {
        switch (suit) {
            case "heart":
                return "\u2665";
            case "diamond":
                return "\u2666";
            case "club":
                return "\u2663";
            case "spade":
                return "\u2660";
            default:
                return "";
        }
    }

    function updatePlayerCards(playerId, cards, suits) {
        const playerContainer = document.querySelector(`.${playerId}-cards .cards`);

        if (playerContainer) {
            const cardElements = playerContainer.getElementsByClassName("card");

            for (let i = 0; i < cards.length; i++) {
                const cardElement = cardElements[i];

                if (cardElement) {
                    const card = cards[i];
                    const suit = suits[i];

                    cardElement.classList.add("card", suit);
                    cardElement.textContent = `${card.value} ${getSuitSymbol(suit)}`;
                } else {
                    console.error(`Card element not found for ${playerId}-card-${i + 1}`);
                }
            }
        } else {
            console.error(`Player container not found for ${playerId}-cards`);
        }
    }

    // Update the players' money
    document.getElementById('player1-money').innerHTML = player1Money;
    document.getElementById('player2-money').innerHTML = player2Money;
    document.getElementById('user-money').innerHTML = userMoney;
    document.getElementById('pot').innerHTML = pot;

    document.getElementById('dealButton').addEventListener('click', dealInitialCards);

    const betButton = document.getElementById('betButton');
    const foldButton = document.getElementById('foldButton');
    const checkButton = document.getElementById('checkButton');

    betButton.disabled = true;
    foldButton.disabled = true;
    checkButton.disabled = true;

    function bet() {
        console.log("Bet!");
    }

    function fold() {
        console.log("Fold!");
    }

    function check() {
        console.log("Check!");
    }

    document.getElementById('dealButton').addEventListener('click', function () {
        dealInitialCards();
        betButton.disabled = false;
        foldButton.disabled = false;
        checkButton.disabled = false;
    });
});

