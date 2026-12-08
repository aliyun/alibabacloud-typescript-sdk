// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListProtectionPolicyApplicationsResponseBodyDataContent extends $dara.Model {
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * {"errorCode":"HbrPolicyNotFound","errorMessage":"po-123***7890"}
   */
  applyDetail?: string;
  /**
   * @remarks
   * The status of the policy application.
   * 
   * @example
   * FAILED
   */
  applyStatus?: string;
  /**
   * @remarks
   * The time when the policy was applied. This value is a UNIX timestamp. Unit: seconds.
   * 
   * @example
   * 1731982746
   */
  applyTime?: number;
  /**
   * @remarks
   * The type of the product.
   * 
   * @example
   * ecs
   */
  productType?: string;
  /**
   * @remarks
   * The ID of the protection policy.
   * 
   * @example
   * p-123***7890
   */
  protectionPolicyId?: string;
  /**
   * @remarks
   * The Alibaba Cloud Resource Name (ARN) of the resource.
   * 
   * @example
   * acs:ecs:123***890:cn-shanghai:instance/i-001***90
   */
  resourceArn?: string;
  /**
   * @remarks
   * The ID of the resource.
   * 
   * @example
   * i-xxxxxxxx
   */
  resourceId?: string;
  /**
   * @remarks
   * The owner of the resource.
   * 
   * @example
   * 123***7890
   */
  resourceOwnerId?: number;
  /**
   * @remarks
   * The type of the resource.
   * 
   * @example
   * ACS::ECS::Instance
   */
  resourceType?: string;
  /**
   * @remarks
   * The type of the sub-protection policy.
   * 
   * @example
   * ECS_AUTO_SNAPSHOT_POLICY
   */
  subProtectionPolicyType?: string;
  /**
   * @remarks
   * The ID of the task.
   * 
   * @example
   * t-0000e4w0u1v592zdf6s7
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      applyDetail: 'ApplyDetail',
      applyStatus: 'ApplyStatus',
      applyTime: 'ApplyTime',
      productType: 'ProductType',
      protectionPolicyId: 'ProtectionPolicyId',
      resourceArn: 'ResourceArn',
      resourceId: 'ResourceId',
      resourceOwnerId: 'ResourceOwnerId',
      resourceType: 'ResourceType',
      subProtectionPolicyType: 'SubProtectionPolicyType',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applyDetail: 'string',
      applyStatus: 'string',
      applyTime: 'number',
      productType: 'string',
      protectionPolicyId: 'string',
      resourceArn: 'string',
      resourceId: 'string',
      resourceOwnerId: 'number',
      resourceType: 'string',
      subProtectionPolicyType: 'string',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListProtectionPolicyApplicationsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The response content.
   */
  content?: ListProtectionPolicyApplicationsResponseBodyDataContent[];
  /**
   * @remarks
   * The maximum number of results requested.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * fb836242f4225fa0f0e0257362dfc6dd
   */
  nextToken?: string;
  /**
   * @remarks
   * The total number of results.
   * 
   * @example
   * 5
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: { 'type': 'array', 'itemType': ListProtectionPolicyApplicationsResponseBodyDataContent },
      maxResults: 'number',
      nextToken: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.content)) {
      $dara.Model.validateArray(this.content);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListProtectionPolicyApplicationsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: ListProtectionPolicyApplicationsResponseBodyData;
  /**
   * @remarks
   * The unique identifier of the request.
   * 
   * @example
   * 34081B20-C4C0-514F-93F6-8EEC3D1A587E
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListProtectionPolicyApplicationsResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

