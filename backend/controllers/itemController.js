const dataService = require('../services/dataService');

const getAllItems = async (req, res) => {
  try {
    const result = await dataService.getAllItems();
    
    if (result.success) {
      res.status(200).json({
        success: true,
        count: result.data.length,
        data: result.data,
        source: result.source
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Failed to fetch items',
        source: result.source
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

const getItemById = async (req, res) => {
  try {
    const result = await dataService.getItemById(req.params.id);
    
    if (result.success) {
      res.status(200).json({
        success: true,
        data: result.data,
        source: result.source
      });
    } else {
      res.status(404).json({
        success: false,
        message: result.message,
        source: result.source
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// Create new item
const createItem = async (req, res) => {
  try {
    const result = await dataService.createItem(req.body);
    
    if (result.success) {
      res.status(201).json({
        success: true,
        data: result.data,
        source: result.source
      });
    } else {
      res.status(500).json({
        success: false,
        message: result.message,
        source: result.source
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// Update item
const updateItem = async (req, res) => {
  try {
    const result = await dataService.updateItem(req.params.id, req.body);
    
    if (result.success) {
      res.status(200).json({
        success: true,
        data: result.data,
        source: result.source
      });
    } else {
      res.status(404).json({
        success: false,
        message: result.message,
        source: result.source
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// Delete item
const deleteItem = async (req, res) => {
  try {
    const result = await dataService.deleteItem(req.params.id);
    
    if (result.success) {
      res.status(200).json({
        success: true,
        message: result.message,
        source: result.source
      });
    } else {
      res.status(404).json({
        success: false,
        message: result.message,
        source: result.source
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
      });
  }
};

module.exports = {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem
};