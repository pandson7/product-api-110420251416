# Product API Architecture Diagrams

This directory contains AWS Architecture Diagrams for the Product API project, generated based on the technical design specifications.

## Generated Diagrams

### 1. Product API Architecture (`product-api-architecture.png`)
- **Overview**: High-level system architecture showing main components
- **Components**: 
  - Client/User interface
  - API Gateway with REST endpoints
  - Lambda functions (getProducts, initializeData)
  - DynamoDB ProductsTable
  - CloudWatch monitoring
- **Data Flow**: Left-to-right flow from client through API Gateway to Lambda and DynamoDB

### 2. Product API Data Flow (`product-api-dataflow.png`)
- **Overview**: Detailed request/response flow with specific API endpoints
- **Components**:
  - API Gateway with specific endpoints (GET /products, GET /products/{id})
  - Lambda function processing
  - DynamoDB table with sample product categories
  - Monitoring and logging components
- **Features**: Shows both request flow (solid lines) and response flow (dashed green lines)

### 3. Product API Infrastructure (`product-api-infrastructure.png`)
- **Overview**: Complete infrastructure deployment view with CDK components
- **Components**:
  - CDK TypeScript deployment stack
  - API Gateway with CORS and rate limiting
  - Lambda functions with Node.js runtime
  - IAM roles and policies for security
  - DynamoDB with on-demand billing
  - CloudWatch monitoring, logging, and alerting
- **Security**: Shows IAM role-based access control and least privilege permissions

## Technical Specifications

### API Endpoints
- `GET /products` - Retrieve all products
- `GET /products/{id}` - Retrieve specific product by ID

### AWS Services Used
- **API Gateway**: REST API with CORS support and throttling
- **Lambda**: Node.js runtime for serverless compute
- **DynamoDB**: NoSQL database with on-demand billing
- **CloudWatch**: Monitoring, logging, and alerting
- **IAM**: Role-based access control

### Data Model
Products stored in DynamoDB with schema:
- productId (Primary Key)
- name, category, brand (Required fields)
- Additional flexible attributes (description, price, specifications, etc.)

### Sample Data Categories
- Electronics (smartphones, laptops)
- Clothing (shirts, shoes)  
- Home & Garden (furniture, tools)

## File Locations
All diagrams are saved as PNG files in:
`/home/pandson/echo-architect-artifacts/product-api-110420251416/generated-diagrams/generated-diagrams/`
