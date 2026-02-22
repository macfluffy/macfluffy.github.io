export function HomePage() {
    return (
        <section className="blog post" idName="digiscan-blog">
            <h1>Making a trading card game search engine</h1>
            <p>
                Searching for cards in a card game can be quite frustrating. Do you know the exact name of the card? Do you know its features? Do you know what search prompts to use?

                Throughout my years of playing various card games I've had to use a few of these sites to find, such as Fabrary (https://fabrary.net/), Scryfall (https://scryfall.com/), Magic Gatherer (https://gatherer.wizards.com/), and Digimon CardDev Library (https://digimoncard.dev/), but only one had the satisfactory user experience. If you’ve ever played Magic the Gathering, this is a site you would have come across often. Scryfall has an incredibly powerful search engine, and it offers complex search queries and community-moderated, custom labelling of cards that have a more colloquial name as their identifier.

                In my recent years playing Digimon, nothing has come close to the capabilities of Scryfall's search engine, so I sought to make one for myself.

                User Stories
                As a player myself, I’ve found myself asking and wanting these particular features:

                I’d like to create a decklist that I can edit and share with others

                I’d like to see all versions and prints of cards

                I’d like to know the ruling on a specific card

                I don’t know the actual name of the card; I only know it as “...” or I think it has a picture of a “...”

                Additional Stories but are not covered in this current scope:
                I wish I could keep a track record of my deck

                I wish I could host my own tournament with my friends and organise the matchups

                I wish I could see how other decks have performed

                I wish I could see what events are on 

                Examples:

                Searching
                Scryfall
                Powerful and you can view multiple rulings, see every different version of the same card

                Sharing Decklists:
                Scryfall
                Allows sharing decklists through site, if you have an account you can click the copy deck list for you to add to your own digital collection, and modify.

                Unlike digimon card dev, it is harder to add cards to lists. You need a separate tab/page open and search for the cards if you dont know the card name.

                Digimon card dev
                Doesn’t support decklist sharing by website, its through images or text
                Adding cards to your deck is super simple. The UI can get frustrating to navigate because it takes up the screen at times.
                Challenges:
                1. Future-proofing the schema
                2. Respecting copyright
                3. Maintaining privacy of users and players
                4. Available API usages and licensing


                Evolution of the game and the card characteristics
                In TCGs, it’s in its very nature for the game designers to explore brand new mechanics, and new formatting or changes that break the very template of the game. This makes having a solid foundation in your database quite challenging. How do we scale or plan for a database, where the rules and structure of the data are changed frequently?

                decoupling: https://awadrahman.medium.com/the-decoupling-principle-for-future-proof-data-architectures-9c8ace859905

                One of Scryfall's greatest strengths that make it distinct to its competitors, is their understanding of the complexity of the cards themselves. https://scryfall.com/docs/api/cards

                They’ve achieved this through decoupling and normalization of a card’s characteristics, and used joins and junction tables to build up the card object. Let’s take a look at Digimon TCG in its early days.

                examples:
                Card name
                Card colour
                Card Type

                At the start of the game from sets BT1 to BT7, there were only mono-coloured cards. The first two sets introduced the seven colours of Digimon. Starting in set BT8 dual-coloured cards were introduced into the game, and now with the release of set BT25 we will see multi-typed cards. As cards become multi-coloured, and multi-typed, the standard model could no longer satisfy the first form of normalisation. Rows would be unable to have a single entry to define a card’s colour or type.

                The solution is to normalise these characteristics into their own tables, and define the relationships of the card’s colouring and card’s typing, in their own junction tables. This is better than the alternatives of turning a column into an array of colours, or referring to colours as every possible colour combination. These all break the second laws of normalization. 

                The card object is then built off back-relations and joins to showcase their colour identity, types.

                Card Number
                Card Colour
                Card Type
                ST24-07
                Red, Yellow
                Digimon, Option
                ….
                …, …., ….
                …


                To be
                cards_object
                Card ID
                Card Number
                00001
                ST24-07


                Colours

                colour_ID
                Colour
                1
                red
                2
                blue
                3
                yellow
                …
                …
                7
                white


                Types

                colour_ID
                Colour
                1
                Digimon
                2
                Options
                …
                …


                card_colour_identities

                Card ID
                colour_id
                00001
                1
                00001
                3

                Card_typing

                Card ID
                type_id
                00001
                1
                00001
                2



                Copyright, Policies, and APIs

                Bandai, the owners of the Digimon TCG, themselves do not have any policies around the fair use of their IPs or have any API tools to access their card or tournament data or access to their own mobile web application.
            </p>
        </section>
    )
}