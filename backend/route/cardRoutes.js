// const express = require('express');
// const { getCard, addCard } = require('../controllers/cardController');

import express from 'express';
import { getCard, addCard } from '../controllers/cardController.js';
const router = express.Router();


router.get('/', getCard);
router.post('/', addCard);


export default router;