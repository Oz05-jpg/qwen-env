import express from 'express';
import Investment from '../models/Investment.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   GET /api/investments
// @desc    Get all investments for logged in user
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const investments = await Investment.find({ userId: req.user._id });
    res.json(investments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/investments
// @desc    Add new investment
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const investment = new Investment({
      ...req.body,
      userId: req.user._id
    });

    await investment.save();
    res.json(investment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/investments/:id
// @desc    Update investment
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    let investment = await Investment.findById(req.params.id);

    if (!investment) {
      return res.status(404).json({ message: 'Investment not found' });
    }

    // Check ownership
    if (investment.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    investment = await Investment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(investment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/investments/:id
// @desc    Delete investment
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const investment = await Investment.findById(req.params.id);

    if (!investment) {
      return res.status(404).json({ message: 'Investment not found' });
    }

    // Check ownership
    if (investment.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await investment.deleteOne();
    res.json({ message: 'Investment removed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
