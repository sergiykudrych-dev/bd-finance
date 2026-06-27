const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// ===== middleware =====

app.use(cors());
app.use(express.json());

// ===== MongoDB =====

mongoose
  .connect('mongodb+srv://sergiykudrych24_db_user:Uuy3nZZc14ZS4kac@finance.lrsh6bs.mongodb.net/finance-app?retryWrites=true&w=majority')
  .then(() => {
    console.log('MongoDB connected');
  })
  .catch((err) => {
    console.log(err);
  });

// ===== Schema =====

const transactionSchema = new mongoose.Schema({
  amount: Number,

  icon: String,

  category: String,

  commentary: String,

  type: String,

  currency: String,

  time: String,

  date: String,
});

const Transaction = mongoose.model('Transaction', transactionSchema);

const categorySchema = new mongoose.Schema({
  title: String,
  icon: String,
});

const Category = mongoose.model('Category', categorySchema);
// ===== Routes =====

// получить все
app.get('/transactions', async (req, res) => {
  try {
    const transactions = await Transaction.find();

    res.json(transactions);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
app.get('/categories', async (req, res) => {
  try {
    const categories = await Category.find();

    res.json(categories);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// создать
app.post('/transactions', async (req, res) => {
  try {
    const transaction = new Transaction(req.body);

    await transaction.save();

    res.status(201).json({
      message: 'Transaction created',
      transaction,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
// удалить
app.delete('/transactions/:id', async (req, res) => {
  try {
    await Transaction.findByIdAndDelete(req.params.id);

    res.json({
      message: 'Transaction deleted',
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.post('/categories', async (req, res) => {
  try {
    const category = new Category(req.body);

    await category.save();

    res.status(201).json({
      message: 'Category created',
      category,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// ===== start =====

const PORT = process.env.PORT || 3000;


app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    uptime: process.uptime(),
    time: new Date().toISOString(),
  });
});


app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
// sergiykudrych24_db_user
// Uuy3nZZc14ZS4kac
// mongodb+srv://sergiykudrych24_db_user:Uuy3nZZc14ZS4kac@finance.lrsh6bs.mongodb.net/?appName=Finance
