#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { ProductApiStack110420251416 } from '../lib/cdk-app-stack';

const app = new cdk.App();
new ProductApiStack110420251416(app, 'ProductApiStack110420251416', {
  env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: process.env.CDK_DEFAULT_REGION },
});
