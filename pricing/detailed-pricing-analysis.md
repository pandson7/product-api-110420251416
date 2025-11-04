# Product API Solution - Detailed AWS Pricing Analysis

## Executive Summary

This document provides a comprehensive cost analysis for the Product API solution, a serverless architecture using AWS API Gateway, Lambda, and DynamoDB. The solution is designed for scalability and cost-effectiveness with pay-as-you-go pricing.

**Key Cost Drivers:**
- API Gateway requests: $3.50 per million requests
- Lambda compute: $0.0000166667 per GB-second + $0.20 per million requests
- DynamoDB operations: $0.125 per million reads, $0.625 per million writes
- DynamoDB storage: $0.25 per GB-month (after 25GB free tier)

## Architecture Overview

The Product API solution consists of:
- **API Gateway**: REST API with 2 endpoints (`GET /products`, `GET /products/{id}`)
- **Lambda Functions**: 2 functions (getProducts, initializeData) with 128MB memory
- **DynamoDB**: Single table with on-demand billing for product catalog
- **CloudWatch**: Basic logging and monitoring

## Detailed Pricing Breakdown

### 1. Amazon API Gateway

**Pricing Model:** Pay per request
- **First 333 million requests/month:** $3.50 per million requests
- **Next 667 million requests/month:** $2.80 per million requests
- **Next 19 billion requests/month:** $2.38 per million requests
- **Over 20 billion requests/month:** $1.51 per million requests

### 2. AWS Lambda

**Pricing Components:**
- **Requests:** $0.20 per million requests
- **Compute Time:** 
  - First 6 billion GB-seconds/month: $0.0000166667 per GB-second
  - Next 9 billion GB-seconds/month: $0.0000150000 per GB-second
  - Over 15 billion GB-seconds/month: $0.0000133334 per GB-second

**Memory Configuration:** 128MB (0.125GB)
**Average Execution Time:** 200ms (0.2 seconds)
**GB-seconds per request:** 0.125GB × 0.2s = 0.025 GB-seconds

### 3. Amazon DynamoDB

**On-Demand Pricing:**
- **Read Request Units:** $0.125 per million read request units
- **Write Request Units:** $0.625 per million write request units
- **Storage:** 
  - First 25 GB/month: Free
  - Beyond 25 GB: $0.25 per GB-month

**Request Unit Consumption:**
- Simple read (≤4KB): 1 read request unit
- Simple write (≤1KB): 1 write request unit

### 4. Amazon CloudWatch

**Pricing Components:**
- **Log Ingestion:** $0.50 per GB ingested
- **Log Storage:** $0.03 per GB-month
- **Metrics:** First 10 metrics free, then $0.30 per metric per month

## Cost Scenarios

### Scenario 1: Low Usage (Development/Testing)
**Monthly Traffic:** 10,000 API requests

| Service | Usage | Calculation | Monthly Cost |
|---------|-------|-------------|--------------|
| API Gateway | 10,000 requests | $3.50/1M × 0.01M = $0.035 | $0.035 |
| Lambda Requests | 10,000 requests | $0.20/1M × 0.01M = $0.002 | $0.002 |
| Lambda Compute | 250 GB-seconds | $0.0000166667 × 250 = $0.004 | $0.004 |
| DynamoDB Reads | 8,000 reads | $0.125/1M × 0.008M = $0.001 | $0.001 |
| DynamoDB Writes | 2,000 writes | $0.625/1M × 0.002M = $0.001 | $0.001 |
| DynamoDB Storage | 0.2 GB | Free (within 25GB tier) | $0.000 |
| CloudWatch Logs | 0.1 GB | $0.50 × 0.1 + $0.03 × 0.1 = $0.053 | $0.053 |
| **Total** | | | **$0.096** |

### Scenario 2: Medium Usage (Production)
**Monthly Traffic:** 100,000 API requests

| Service | Usage | Calculation | Monthly Cost |
|---------|-------|-------------|--------------|
| API Gateway | 100,000 requests | $3.50/1M × 0.1M = $0.350 | $0.350 |
| Lambda Requests | 100,000 requests | $0.20/1M × 0.1M = $0.020 | $0.020 |
| Lambda Compute | 2,500 GB-seconds | $0.0000166667 × 2,500 = $0.042 | $0.042 |
| DynamoDB Reads | 80,000 reads | $0.125/1M × 0.08M = $0.010 | $0.010 |
| DynamoDB Writes | 20,000 writes | $0.625/1M × 0.02M = $0.013 | $0.013 |
| DynamoDB Storage | 0.5 GB | Free (within 25GB tier) | $0.000 |
| CloudWatch Logs | 0.5 GB | $0.50 × 0.5 + $0.03 × 0.5 = $0.265 | $0.265 |
| **Total** | | | **$0.700** |

### Scenario 3: High Usage (Scale)
**Monthly Traffic:** 1,000,000 API requests

| Service | Usage | Calculation | Monthly Cost |
|---------|-------|-------------|--------------|
| API Gateway | 1,000,000 requests | $3.50/1M × 1M = $3.500 | $3.500 |
| Lambda Requests | 1,000,000 requests | $0.20/1M × 1M = $0.200 | $0.200 |
| Lambda Compute | 25,000 GB-seconds | $0.0000166667 × 25,000 = $0.417 | $0.417 |
| DynamoDB Reads | 800,000 reads | $0.125/1M × 0.8M = $0.100 | $0.100 |
| DynamoDB Writes | 200,000 writes | $0.625/1M × 0.2M = $0.125 | $0.125 |
| DynamoDB Storage | 2.0 GB | Free (within 25GB tier) | $0.000 |
| CloudWatch Logs | 2.0 GB | $0.50 × 2.0 + $0.03 × 2.0 = $1.060 | $1.060 |
| **Total** | | | **$5.402** |

## Cost Optimization Recommendations

### Immediate Actions
1. **API Gateway Caching**: Implement caching for frequently accessed product data to reduce Lambda invocations by up to 80%
2. **Lambda Memory Optimization**: Test different memory configurations (128MB-3008MB) to find the optimal price/performance ratio
3. **DynamoDB Query Optimization**: Use efficient query patterns to minimize read request units
4. **CloudWatch Log Retention**: Set appropriate log retention periods (7-30 days) to control storage costs

### Medium-term Optimizations
1. **DynamoDB Provisioned Capacity**: Consider switching from on-demand to provisioned capacity if usage patterns become predictable (can save 20-40%)
2. **API Gateway Regional Endpoints**: Use regional endpoints instead of edge-optimized for better performance and lower costs
3. **Lambda Provisioned Concurrency**: Only use for critical functions with strict latency requirements
4. **Monitoring and Alerting**: Set up cost alerts and usage monitoring to prevent unexpected charges

### Long-term Strategies
1. **Reserved Capacity**: Consider DynamoDB reserved capacity for predictable workloads (up to 76% savings)
2. **Compute Savings Plans**: For consistent Lambda usage, consider compute savings plans (up to 17% savings)
3. **Architecture Review**: Regularly review architecture for new AWS services that might offer better cost efficiency

## Free Tier Benefits

**AWS Free Tier includes:**
- DynamoDB: 25 GB storage, 25 read/write capacity units
- Lambda: 1M requests and 400,000 GB-seconds per month
- CloudWatch: 10 metrics, 5GB log ingestion, 5GB log storage
- API Gateway: No free tier for REST APIs

**Note:** Free tier benefits apply for the first 12 months after AWS account creation.

## Assumptions and Limitations

### Assumptions
- US East (N. Virginia) region deployment
- Standard ON DEMAND pricing model
- Product catalog with ~100 products initially
- Average product record size of 2KB
- Lambda functions: 128MB memory, 200ms average execution
- Read/write ratio: 80% reads, 20% writes
- No caching implemented initially
- CloudWatch logs retention: 30 days

### Exclusions
- Data transfer costs between regions
- Custom domain and SSL certificate costs
- Development and testing environment costs
- Advanced monitoring and alerting beyond basic CloudWatch
- Backup and disaster recovery costs
- Security services (WAF, Shield, etc.)
- Network Load Balancer or Application Load Balancer costs

## Monitoring and Cost Control

### Key Metrics to Monitor
1. **API Gateway**: Request count, error rates, latency
2. **Lambda**: Invocation count, duration, error rates, memory utilization
3. **DynamoDB**: Read/write capacity consumption, throttling events, storage usage
4. **CloudWatch**: Log volume, metric count

### Cost Alerts
Set up billing alerts for:
- Monthly spend > $10 (low usage)
- Monthly spend > $50 (medium usage)
- Monthly spend > $200 (high usage)
- Unusual spikes in any service costs

### Regular Reviews
- Weekly: Review usage patterns and costs
- Monthly: Analyze cost trends and optimization opportunities
- Quarterly: Architecture review for new AWS services and pricing changes

## Conclusion

The Product API solution offers excellent cost efficiency for serverless workloads with its pay-as-you-go model. Key cost drivers are API Gateway requests and Lambda compute time. With proper optimization, monthly costs can range from under $0.10 for development to around $5.40 for high-traffic production workloads.

The architecture's serverless nature ensures you only pay for actual usage, making it ideal for variable or unpredictable traffic patterns. Regular monitoring and optimization can help maintain cost efficiency as the solution scales.

---

**Report Generated:** November 4, 2025  
**Pricing Data Source:** AWS Pricing API  
**Region:** US East (N. Virginia)  
**Currency:** USD
