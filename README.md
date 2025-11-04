# Product API - AWS Serverless Solution

A complete AWS serverless solution for a Product API that provides access to product specifications stored in DynamoDB with flexible JSON schema support.

## 🏗️ Architecture

This project implements a serverless architecture using:

- **AWS Lambda** - Serverless compute for API logic
- **Amazon DynamoDB** - NoSQL database for product storage
- **Amazon API Gateway** - REST API endpoint management
- **AWS CDK** - Infrastructure as Code

## 🚀 Features

- **RESTful API** with GET endpoints for product retrieval
- **Flexible JSON Schema** supporting various product attributes
- **Auto-scaling DynamoDB** with provisioned capacity
- **CORS enabled** for web client access
- **Comprehensive error handling** with proper HTTP status codes
- **Sample data initialization** with 6 diverse products

## 📋 API Endpoints

### Base URL
```
https://ky81syytl0.execute-api.us-east-1.amazonaws.com/prod/
```

### Endpoints

#### GET /products
Retrieve all products
```bash
curl https://ky81syytl0.execute-api.us-east-1.amazonaws.com/prod/products
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "productId": "ELEC001",
      "name": "iPhone 15 Pro",
      "category": "Electronics",
      "brand": "Apple",
      "price": 999.99,
      "specifications": {
        "weight": "187g",
        "color": "Natural Titanium",
        "storage": "128GB"
      }
    }
  ],
  "message": "Products retrieved successfully"
}
```

#### GET /products/{id}
Retrieve a specific product by ID
```bash
curl https://ky81syytl0.execute-api.us-east-1.amazonaws.com/prod/products/ELEC001
```

**Response:**
```json
{
  "success": true,
  "data": {
    "productId": "ELEC001",
    "name": "iPhone 15 Pro",
    "category": "Electronics",
    "brand": "Apple",
    "price": 999.99,
    "specifications": {
      "weight": "187g",
      "color": "Natural Titanium",
      "storage": "128GB"
    }
  },
  "message": "Product retrieved successfully"
}
```

## 🛠️ Local Development

### Prerequisites
- Node.js 18+ 
- AWS CLI configured
- AWS CDK CLI installed

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd product-api-110420251416

# Install CDK dependencies
cd cdk-app
npm install

# Install Lambda dependencies
cd ../src/lambda
npm install
```

### Deployment
```bash
# Navigate to CDK app
cd cdk-app

# Deploy the stack
cdk deploy
```

### Testing
```bash
# Run CDK tests
npm test

# Test API endpoints
curl https://your-api-gateway-url/prod/products
curl https://your-api-gateway-url/prod/products/ELEC001
```

## 📁 Project Structure

```
product-api-110420251416/
├── README.md                    # This file
├── PROJECT_SUMMARY.md          # Detailed project summary
├── task_description.md         # Original requirements
├── jira-stories-summary.md     # Development tasks breakdown
├── cdk-app/                    # AWS CDK Infrastructure
│   ├── lib/
│   │   └── cdk-app-stack.ts   # Main CDK stack definition
│   ├── bin/
│   │   └── cdk-app.ts         # CDK app entry point
│   ├── test/
│   │   └── cdk-app.test.ts    # CDK stack tests
│   └── package.json           # CDK dependencies
├── src/
│   └── lambda/
│       ├── index.js           # Main Lambda function
│       ├── init-data.js       # Data initialization
│       └── package.json       # Lambda dependencies
├── specs/                      # Technical specifications
│   ├── requirements.md        # Functional requirements
│   ├── design.md             # System design
│   └── tasks.md              # Implementation tasks
├── generated-diagrams/         # Architecture diagrams
│   └── generated-diagrams/
│       ├── product-api-architecture.png
│       ├── product-api-dataflow.png
│       └── product-api-infrastructure.png
├── pricing/                    # Cost analysis
│   ├── cost-analysis.md
│   └── detailed-pricing-analysis.md
└── qr-code/                   # Project QR code
    └── qr-code-product-api-110420251416.png
```

## 💾 Sample Data

The API comes pre-populated with 6 sample products across different categories:

### Electronics
- iPhone 15 Pro (ELEC001)
- MacBook Air M3 (ELEC002)

### Clothing  
- Classic Cotton T-Shirt (CLOTH001)
- Running Shoes (CLOTH002)

### Home & Garden
- Ergonomic Office Chair (HOME001)
- Cordless Drill Set (HOME002)

## 🔒 Security

- **IAM Roles** with minimal required permissions
- **DynamoDB** access scoped to specific table
- **API Gateway** with CORS configuration
- **Lambda** functions with appropriate timeout and memory settings

## 💰 Cost Optimization

- **Provisioned DynamoDB** with auto-scaling (1-10 capacity units)
- **Lambda** with optimized memory allocation
- **API Gateway** REST API for cost-effective requests

## 📊 Monitoring

The solution includes:
- **CloudWatch Logs** for Lambda function debugging
- **DynamoDB Metrics** for performance monitoring
- **API Gateway Metrics** for request tracking

## 🧪 Testing

### Automated Tests
```bash
cd cdk-app
npm test
```

### Manual Testing
Use the provided curl commands or any HTTP client to test the API endpoints.

## 🚀 Deployment Information

- **Region**: us-east-1
- **Stack Name**: ProductApiStack110420251416
- **DynamoDB Table**: ProductsTable110420251416
- **API Gateway**: Product API 110420251416

## 📝 License

This project is created as a demonstration of AWS serverless architecture patterns.

## 🤝 Contributing

This is a demonstration project. For production use, consider adding:
- Authentication and authorization
- Input validation and sanitization
- Pagination for large datasets
- Caching mechanisms
- Comprehensive monitoring and alerting
- CI/CD pipeline integration
