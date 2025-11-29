import Card from '../model/card.js';

// get cards
const getCard = async (req, res) => {
  try {
    const cards = await Card.find();
    res.status(200).json(cards);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// add card (1 or many)
const addCard = async (req, res) => {
  try {
    if (Array.isArray(req.body)) {
      const cards = await Card.insertMany(req.body);
      return res.status(201).json(cards);
    }

    const newCard = new Card(req.body);
    await newCard.save();
    res.status(201).json(newCard);

  } catch (error) {
    res.status(409).json({ message: error.message });
  }
};

export { getCard, addCard };
