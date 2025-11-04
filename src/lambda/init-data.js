const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const sampleProducts = [
    {
        productId: 'ELEC001',
        name: 'iPhone 15 Pro',
        category: 'Electronics',
        brand: 'Apple',
        description: 'Latest iPhone with advanced camera system',
        price: 999.99,
        specifications: {
            weight: '187g',
            dimensions: '146.6 x 70.6 x 8.25 mm',
            color: 'Natural Titanium',
            storage: '128GB'
        },
        availability: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        productId: 'ELEC002',
        name: 'MacBook Air M3',
        category: 'Electronics',
        brand: 'Apple',
        description: 'Lightweight laptop with M3 chip',
        price: 1299.99,
        specifications: {
            weight: '1.24kg',
            dimensions: '30.41 x 21.5 x 1.13 cm',
            color: 'Space Gray',
            memory: '8GB',
            storage: '256GB SSD'
        },
        availability: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        productId: 'CLOTH001',
        name: 'Classic Cotton T-Shirt',
        category: 'Clothing',
        brand: 'BasicWear',
        description: 'Comfortable cotton t-shirt for everyday wear',
        price: 24.99,
        specifications: {
            material: '100% Cotton',
            sizes: ['S', 'M', 'L', 'XL'],
            color: 'Navy Blue',
            care: 'Machine washable'
        },
        availability: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        productId: 'CLOTH002',
        name: 'Running Shoes',
        category: 'Clothing',
        brand: 'SportMax',
        description: 'Lightweight running shoes with cushioned sole',
        price: 89.99,
        specifications: {
            material: 'Mesh and synthetic',
            sizes: ['7', '8', '9', '10', '11'],
            color: 'Black/White',
            type: 'Athletic footwear'
        },
        availability: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        productId: 'HOME001',
        name: 'Ergonomic Office Chair',
        category: 'Home & Garden',
        brand: 'ComfortPlus',
        description: 'Adjustable office chair with lumbar support',
        price: 299.99,
        specifications: {
            weight: '15kg',
            dimensions: '65 x 65 x 110-120 cm',
            color: 'Black',
            material: 'Mesh and fabric',
            features: ['Height adjustable', 'Lumbar support', '360° swivel']
        },
        availability: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        productId: 'HOME002',
        name: 'Cordless Drill Set',
        category: 'Home & Garden',
        brand: 'PowerTools',
        description: 'Professional cordless drill with accessories',
        price: 149.99,
        specifications: {
            weight: '1.8kg',
            voltage: '18V',
            battery: 'Lithium-ion',
            accessories: ['Drill bits', 'Screwdriver bits', 'Carrying case']
        },
        availability: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
];

exports.handler = async (event) => {
    const tableName = process.env.TABLE_NAME;
    
    try {
        console.log('Starting data initialization...');
        
        for (const product of sampleProducts) {
            const command = new PutCommand({
                TableName: tableName,
                Item: product
            });
            
            await docClient.send(command);
            console.log(`Inserted product: ${product.productId}`);
        }
        
        console.log('Data initialization completed successfully');
        
        return {
            statusCode: 200,
            body: JSON.stringify({
                success: true,
                message: `Successfully initialized ${sampleProducts.length} products`,
                productsCreated: sampleProducts.length
            })
        };
    } catch (error) {
        console.error('Error initializing data:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({
                success: false,
                error: error.message
            })
        };
    }
};
