import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';

export class ProductApiStack110420251416 extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // DynamoDB Table
    const productsTable = new dynamodb.Table(this, 'ProductsTable110420251416', {
      tableName: 'ProductsTable110420251416',
      partitionKey: { name: 'productId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY
    });

    // Enable auto scaling
    productsTable.autoScaleReadCapacity({
      minCapacity: 1,
      maxCapacity: 10
    });
    productsTable.autoScaleWriteCapacity({
      minCapacity: 1,
      maxCapacity: 10
    });

    // Lambda function for product operations
    const getProductsFunction = new lambda.Function(this, 'GetProductsFunction110420251416', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromAsset('../src/lambda'),
      environment: {
        TABLE_NAME: productsTable.tableName
      }
    });

    // Grant DynamoDB permissions
    productsTable.grantReadData(getProductsFunction);

    // API Gateway
    const api = new apigateway.RestApi(this, 'ProductApi110420251416', {
      restApiName: 'Product API 110420251416',
      description: 'API for product specifications',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS
      }
    });

    const productsResource = api.root.addResource('products');
    productsResource.addMethod('GET', new apigateway.LambdaIntegration(getProductsFunction));
    
    const productByIdResource = productsResource.addResource('{id}');
    productByIdResource.addMethod('GET', new apigateway.LambdaIntegration(getProductsFunction));

    // Data initialization function
    const initDataFunction = new lambda.Function(this, 'InitDataFunction110420251416', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'init-data.handler',
      code: lambda.Code.fromAsset('../src/lambda'),
      environment: {
        TABLE_NAME: productsTable.tableName
      },
      timeout: cdk.Duration.minutes(5)
    });

    productsTable.grantWriteData(initDataFunction);

    // Output API URL
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'Product API URL'
    });
  }
}
