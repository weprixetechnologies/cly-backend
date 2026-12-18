const db = require('../utils/dbconnect');
const categoryModel = require('../models/categoryModel');

async function migrate() {
    try {
        console.log('Adding SEO columns to categories table...');
        await categoryModel.ensureSeoColumns();
        console.log('Category SEO migration completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Migration failed:', error);
        process.exit(1);
    }
}

migrate();
