// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeResourcesResponseBodyDataContent extends $dara.Model {
  /**
   * @remarks
   * The data volume of the Archive storage type.
   * 
   * @example
   * 0
   */
  archiveDataSize?: number;
  /**
   * @remarks
   * The number of failed check items.
   * 
   * @example
   * 0
   */
  checkFailedCount?: number;
  /**
   * @remarks
   * The data volume of the Cold Archive storage type.
   * 
   * @example
   * 0
   */
  coldArchiveDataSize?: number;
  /**
   * @remarks
   * The creation time of the resource. This value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1697798340
   */
  createTime?: number;
  /**
   * @remarks
   * The data redundancy type.
   * 
   * @example
   * LRS
   */
  dataRedundancyType?: string;
  /**
   * @remarks
   * Indicates whether data protection score assessment is enabled.
   * 
   * @example
   * true
   */
  enableCheck?: boolean;
  /**
   * @remarks
   * The data volume of the Infrequent Access storage type.
   * 
   * @example
   * 0
   */
  iaDataSize?: number;
  /**
   * @remarks
   * The cloud product type.
   * 
   * @example
   * ecs
   */
  productType?: string;
  /**
   * @remarks
   * The resource protection score.
   * 
   * @example
   * 0
   */
  protectionScore?: number;
  /**
   * @remarks
   * The time when the protection score was last updated. This value is a UNIX timestamp in seconds.
   * 
   * @example
   * 0
   */
  protectionScoreUpdatedTime?: number;
  /**
   * @remarks
   * The region.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The resource ARN (globally unique).
   * 
   * @example
   * acs:ecs:cn-hangzhou:xxxxxxxx:instance/xxxxx
   */
  resourceArn?: string;
  /**
   * @remarks
   * The unique identifier of the resource.
   * 
   * @example
   * i-xxxxxxxx
   */
  resourceId?: string;
  /**
   * @remarks
   * The resource name.
   * 
   * @example
   * test server
   */
  resourceName?: string;
  /**
   * @remarks
   * The resource owner ID.
   * 
   * @example
   * 123***7890
   */
  resourceOwnerId?: number;
  /**
   * @remarks
   * The resource type.
   * 
   * @example
   * ACS::ECS::Instance
   */
  resourceType?: string;
  /**
   * @remarks
   * The number of check items with risks.
   * 
   * @example
   * 0
   */
  riskCount?: number;
  /**
   * @remarks
   * The data volume of the Standard storage type.
   * 
   * @example
   * 0
   */
  standardDataSize?: number;
  /**
   * @remarks
   * The resource status.
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * The data storage class.
   * 
   * @example
   * STANDARD
   */
  storageClass?: string;
  /**
   * @remarks
   * The total data volume.
   * 
   * @example
   * 0
   */
  totalDataSize?: number;
  /**
   * @remarks
   * The ID of the vSwitch.
   * 
   * @example
   * vsw-xxxxxxxx
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The ID of the VPC.
   * 
   * @example
   * vpc-xxxxxxxx
   */
  vpcId?: string;
  /**
   * @remarks
   * The zone.
   * 
   * @example
   * cn-hangzhou-i
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      archiveDataSize: 'ArchiveDataSize',
      checkFailedCount: 'CheckFailedCount',
      coldArchiveDataSize: 'ColdArchiveDataSize',
      createTime: 'CreateTime',
      dataRedundancyType: 'DataRedundancyType',
      enableCheck: 'EnableCheck',
      iaDataSize: 'IaDataSize',
      productType: 'ProductType',
      protectionScore: 'ProtectionScore',
      protectionScoreUpdatedTime: 'ProtectionScoreUpdatedTime',
      regionId: 'RegionId',
      resourceArn: 'ResourceArn',
      resourceId: 'ResourceId',
      resourceName: 'ResourceName',
      resourceOwnerId: 'ResourceOwnerId',
      resourceType: 'ResourceType',
      riskCount: 'RiskCount',
      standardDataSize: 'StandardDataSize',
      status: 'Status',
      storageClass: 'StorageClass',
      totalDataSize: 'TotalDataSize',
      vSwitchId: 'VSwitchId',
      vpcId: 'VpcId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      archiveDataSize: 'number',
      checkFailedCount: 'number',
      coldArchiveDataSize: 'number',
      createTime: 'number',
      dataRedundancyType: 'string',
      enableCheck: 'boolean',
      iaDataSize: 'number',
      productType: 'string',
      protectionScore: 'number',
      protectionScoreUpdatedTime: 'number',
      regionId: 'string',
      resourceArn: 'string',
      resourceId: 'string',
      resourceName: 'string',
      resourceOwnerId: 'number',
      resourceType: 'string',
      riskCount: 'number',
      standardDataSize: 'number',
      status: 'string',
      storageClass: 'string',
      totalDataSize: 'number',
      vSwitchId: 'string',
      vpcId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeResourcesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The collection of records returned in this request.
   */
  content?: DescribeResourcesResponseBodyDataContent[];
  /**
   * @remarks
   * The maximum number of records returned in this request.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The position from which the current call starts reading. An empty value indicates that all data has been read.
   * 
   * @example
   * fb836242f4225fa0f0e0257362dfc6dd
   */
  nextToken?: string;
  /**
   * @remarks
   * The total number of records that match the request conditions. This parameter is optional and may not be returned by default.
   * 
   * @example
   * 149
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
      content: { 'type': 'array', 'itemType': DescribeResourcesResponseBodyDataContent },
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

export class DescribeResourcesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: DescribeResourcesResponseBodyData;
  /**
   * @remarks
   * The unique identifier of the request.
   * 
   * @example
   * 700683DE-0154-56D4-8D76-3B7A2C2C7DF9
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
      data: DescribeResourcesResponseBodyData,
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

