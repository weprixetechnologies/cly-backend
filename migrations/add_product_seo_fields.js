const db = require('../utils/dbconnect');
const productModel = require('../models/productModel');

async function migrate() {
    try {
        console.log('Adding SEO columns to products table...');
        await productModel.ensureSeoColumns();
        console.log('Product SEO migration completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Migration failed:', error);
        process.exit(1);
    }
}

migrate();
