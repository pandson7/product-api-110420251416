const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, ScanCommand, GetCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
    const tableName = process.env.TABLE_NAME;
    
    try {
        // Check if this is a request for a specific product
        if (event.pathParameters && event.pathParameters.id) {
            const productId = event.pathParameters.id;
            
            const command = new GetCommand({
                TableName: tableName,
                Key: { productId }
            });
            
            const result = await docClient.send(command);
            
            if (!result.Item) {
                return {
                    statusCode: 404,
                    headers: {
                        'Content-Type': 'application/json',
                        'Access-Control-Allow-Origin': '*'
                    },
                    body: JSON.stringify({
                        success: false,
                        error: 'Product not found',
                        statusCode: 404
                    })
                };
            }
            
            return {
                statusCode: 200,
                headers: {
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*'
                },
                body: JSON.stringify({
                    success: true,
                    data: result.Item,
                    message: 'Product retrieved successfully'
                })
            };
        } else {
            // Get all products
            const command = new ScanCommand({
                TableName: tableName
            });
            
            const result = await docClient.send(command);
            
            return {
                statusCode: 200,
                headers: {
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*'
                },
                body: JSON.stringify({
                    success: true,
                    data: result.Items || [],
                    message: 'Products retrieved successfully'
                })
            };
        }
    } catch (error) {
        console.error('Error:', error);
        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            body: JSON.stringify({
                success: false,
                error: 'Internal server error',
                statusCode: 500
            })
        };
    }
};
