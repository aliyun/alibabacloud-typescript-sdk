// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ValidatePolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of validation results to return in a single request.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Leave this parameter empty for the first request. For subsequent requests, use the NextToken value returned in the previous response.
   * 
   * @example
   * eyJpbmRleCI6IjIifQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The content of the access policy to validate. The maximum length is 61,440 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * {
   *     "Version": "1",
   *     "Statement": [{
   *         "Effect": "Allow",
   *         "Action": "ecs:*",
   *         "Resources": "*" 
   *     }]
   * }
   * 
   * **if can be null:**
   * false
   */
  policyDocument?: string;
  /**
   * @remarks
   * The policy type.
   * 
   * This parameter is required.
   * 
   * @example
   * IdentityBasedPolicy
   */
  policyType?: string;
  /**
   * @remarks
   * The resource type. This parameter can be specified only when PolicyType is set to ResourceBasedPolicy. This parameter is used for more precise resource policy validation.
   * 
   * @example
   * ACS::OSS::Bucket
   */
  validatePolicyResourceType?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      policyDocument: 'PolicyDocument',
      policyType: 'PolicyType',
      validatePolicyResourceType: 'ValidatePolicyResourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      policyDocument: 'string',
      policyType: 'string',
      validatePolicyResourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

