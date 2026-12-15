// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAnalyzedResourcesResponseBodyAnalyzedResources extends $dara.Model {
  /**
   * @remarks
   * The resource ARN.
   * 
   * @example
   * acs:oss:oss-cn-hangzhou:1234567890:my-bucket
   */
  resourceArn?: string;
  /**
   * @remarks
   * The ID of the account that owns the resource.
   * 
   * @example
   * 1234567890
   */
  resourceOwnerAccount?: string;
  /**
   * @remarks
   * The resource type.
   * 
   * @example
   * ACS::OSS::Bucket
   */
  resourceType?: string;
  static names(): { [key: string]: string } {
    return {
      resourceArn: 'ResourceArn',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceType: 'ResourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceArn: 'string',
      resourceOwnerAccount: 'string',
      resourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAnalyzedResourcesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of analyzed resources.
   */
  analyzedResources?: ListAnalyzedResourcesResponseBodyAnalyzedResources[];
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * eyJpbmRleCI6IjIifQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A1B2C3D4-E5F6-7890-ABCD-EF1234567890
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      analyzedResources: 'AnalyzedResources',
      nextToken: 'NextToken',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyzedResources: { 'type': 'array', 'itemType': ListAnalyzedResourcesResponseBodyAnalyzedResources },
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.analyzedResources)) {
      $dara.Model.validateArray(this.analyzedResources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

