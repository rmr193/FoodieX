import MenuItem from '../models/MenuItem.js';
import Category from '../models/Category.js';

// @desc    Get all menu items
// @route   GET /api/menu
// @access  Public
export const getMenuItems = async (req, res) => {
  try {
    const { category, featured, available } = req.query;
    const query = {};

    if (category) {
      query.category = category;
    }
    if (featured !== undefined) {
      query.featured = featured === 'true';
    }
    if (available !== undefined) {
      query.available = available === 'true';
    }

    const menuItems = await MenuItem.find(query)
      .populate('category', 'name')
      .sort({ createdAt: -1 });

    res.json(menuItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single menu item
// @route   GET /api/menu/:id
// @access  Public
export const getMenuItem = async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id).populate(
      'category',
      'name description'
    );

    if (menuItem) {
      res.json(menuItem);
    } else {
      res.status(404).json({ message: 'Menu item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create menu item
// @route   POST /api/menu
// @access  Private/Admin
export const createMenuItem = async (req, res) => {
  try {
    const { name, description, price, category, available, featured, image } =
      req.body;

    const menuItem = await MenuItem.create({
      name,
      description,
      price,
      category,
      available: available !== undefined ? available : true,
      featured: featured !== undefined ? featured : false,
      image: image || req.file?.path || '',
    });

    const populatedItem = await MenuItem.findById(menuItem._id).populate(
      'category',
      'name'
    );

    res.status(201).json(populatedItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update menu item
// @route   PUT /api/menu/:id
// @access  Private/Admin
export const updateMenuItem = async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id);

    if (menuItem) {
      menuItem.name = req.body.name || menuItem.name;
      menuItem.description = req.body.description || menuItem.description;
      menuItem.price = req.body.price || menuItem.price;
      menuItem.category = req.body.category || menuItem.category;
      menuItem.available =
        req.body.available !== undefined
          ? req.body.available
          : menuItem.available;
      menuItem.featured =
        req.body.featured !== undefined
          ? req.body.featured
          : menuItem.featured;
      if (req.body.image) {
        menuItem.image = req.body.image;
      }
      if (req.file) {
        menuItem.image = req.file.path;
      }

      const updatedItem = await menuItem.save();
      const populatedItem = await MenuItem.findById(updatedItem._id).populate(
        'category',
        'name'
      );

      res.json(populatedItem);
    } else {
      res.status(404).json({ message: 'Menu item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete menu item
// @route   DELETE /api/menu/:id
// @access  Private/Admin
export const deleteMenuItem = async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id);

    if (menuItem) {
      await menuItem.deleteOne();
      res.json({ message: 'Menu item removed' });
    } else {
      res.status(404).json({ message: 'Menu item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

