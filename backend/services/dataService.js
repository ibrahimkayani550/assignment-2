const fs = require('fs').promises;
const path = require('path');
const mongoose = require('mongoose');
const Item = require('../models/itemModel');

class DataService {
  constructor() {
    this.jsonFilePath = path.join(__dirname, '../data/books.json');
    this.isMongoConnected = false;
    this.initializeMongoStatus();
  }

  async initializeMongoStatus() {
    try {
      // Check if mongoose is connected
      if (mongoose.connection.readyState === 1) {
        this.isMongoConnected = true;
        console.log('✅ MongoDB connection status: Connected');
      } else {
        this.isMongoConnected = false;
        console.log('⚠️  MongoDB connection status: Disconnected - Using JSON fallback');
      }
    } catch (error) {
      this.isMongoConnected = false;
      console.log('⚠️  MongoDB connection status: Error - Using JSON fallback');
    }
  }

  async readJsonFile() {
    try {
      const data = await fs.readFile(this.jsonFilePath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error('❌ Error reading JSON file:', error.message);
      return [];
    }
  }

  async writeJsonFile(data) {
    try {
      await fs.writeFile(this.jsonFilePath, JSON.stringify(data, null, 2), 'utf8');
      return true;
    } catch (error) {
      console.error('❌ Error writing JSON file:', error.message);
      return false;
    }
  }

  async getAllItems() {
    if (this.isMongoConnected) {
      try {
        const items = await Item.find().sort({ createdAt: -1 });
        return { success: true, data: items, source: 'mongodb' };
      } catch (error) {
        console.log('⚠️  MongoDB query failed, falling back to JSON');
        this.isMongoConnected = false;
      }
    }
    
    // Fallback to JSON
    const items = await this.readJsonFile();
    return { success: true, data: items, source: 'json' };
  }

  async getItemById(id) {
    if (this.isMongoConnected) {
      try {
        const item = await Item.findById(id);
        if (item) {
          return { success: true, data: item, source: 'mongodb' };
        }
      } catch (error) {
        console.log('⚠️  MongoDB query failed, falling back to JSON');
        this.isMongoConnected = false;
      }
    }
    
    // Fallback to JSON
    const items = await this.readJsonFile();
    const item = items.find(item => item._id === id);
    if (item) {
      return { success: true, data: item, source: 'json' };
    }
    return { success: false, message: 'Item not found', source: 'json' };
  }

  async createItem(itemData) {
    if (this.isMongoConnected) {
      try {
        const item = await Item.create(itemData);
        return { success: true, data: item, source: 'mongodb' };
      } catch (error) {
        console.log('⚠️  MongoDB creation failed, falling back to JSON');
        this.isMongoConnected = false;
      }
    }
    
    // Fallback to JSON
    const items = await this.readJsonFile();
    const newItem = {
      _id: (items.length + 1).toString(),
      ...itemData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    items.push(newItem);
    const writeSuccess = await this.writeJsonFile(items);
    
    if (writeSuccess) {
      return { success: true, data: newItem, source: 'json' };
    } else {
      return { success: false, message: 'Failed to save to JSON file', source: 'json' };
    }
  }

  async updateItem(id, updateData) {
    if (this.isMongoConnected) {
      try {
        const item = await Item.findByIdAndUpdate(id, updateData, {
          new: true,
          runValidators: true
        });
        if (item) {
          return { success: true, data: item, source: 'mongodb' };
        }
      } catch (error) {
        console.log('⚠️  MongoDB update failed, falling back to JSON');
        this.isMongoConnected = false;
      }
    }
    
    // Fallback to JSON
    const items = await this.readJsonFile();
    const itemIndex = items.findIndex(item => item._id === id);
    
    if (itemIndex === -1) {
      return { success: false, message: 'Item not found', source: 'json' };
    }
    
    const updatedItem = {
      ...items[itemIndex],
      ...updateData,
      updatedAt: new Date().toISOString()
    };
    
    items[itemIndex] = updatedItem;
    const writeSuccess = await this.writeJsonFile(items);
    
    if (writeSuccess) {
      return { success: true, data: updatedItem, source: 'json' };
    } else {
      return { success: false, message: 'Failed to update JSON file', source: 'json' };
    }
  }

  async deleteItem(id) {
    if (this.isMongoConnected) {
      try {
        const item = await Item.findByIdAndDelete(id);
        if (item) {
          return { success: true, message: 'Item deleted successfully', source: 'mongodb' };
        }
      } catch (error) {
        console.log('⚠️  MongoDB deletion failed, falling back to JSON');
        this.isMongoConnected = false;
      }
    }
    
    // Fallback to JSON
    const items = await this.readJsonFile();
    const itemIndex = items.findIndex(item => item._id === id);
    
    if (itemIndex === -1) {
      return { success: false, message: 'Item not found', source: 'json' };
    }
    
    items.splice(itemIndex, 1);
    const writeSuccess = await this.writeJsonFile(items);
    
    if (writeSuccess) {
      return { success: true, message: 'Item deleted successfully', source: 'json' };
    } else {
      return { success: false, message: 'Failed to delete from JSON file', source: 'json' };
    }
  }

  async getConnectionStatus() {
    return {
      mongodb: this.isMongoConnected,
      json: true,
      timestamp: new Date().toISOString()
    };
  }
}

module.exports = new DataService();
