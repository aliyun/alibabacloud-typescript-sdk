// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeTopRiskyResourcesResponseBodyDataContent extends $dara.Model {
  /**
   * @remarks
   * The data volume of the archive storage type.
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
   * The data volume of the cold archive storage type.
   * 
   * @example
   * 0
   */
  coldArchiveDataSize?: number;
  /**
   * @remarks
   * The creation time of the resource. This value is a UNIX timestamp. Unit: seconds.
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
   * Indicates whether the data protection score assessment is enabled.
   * 
   * @example
   * true
   */
  enableCheck?: boolean;
  /**
   * @remarks
   * The data volume of the infrequent access storage type.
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
   * 90
   */
  protectionScore?: number;
  /**
   * @remarks
   * The time when the protection score was last updated. This value is a UNIX timestamp. Unit: seconds.
   * 
   * @example
   * 1726036498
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
   * test-server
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
   * The data volume of the standard storage type.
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
   * The data volume.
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
   * cn-hangzhou-j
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

export class DescribeTopRiskyResourcesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The collection of records returned in this request.
   */
  content?: DescribeTopRiskyResourcesResponseBodyDataContent[];
  /**
   * @remarks
   * The maximum number of records returned in this request.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The position from which the current call starts reading. An empty value indicates that all data has been read.
   * 
   * @example
   * e557bc9a65fe22cb5e2a3b240f06b0de
   */
  nextToken?: string;
  /**
   * @remarks
   * The total number of records that match the request conditions. This parameter is optional and may not be returned by default.
   * 
   * @example
   * 10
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
      content: { 'type': 'array', 'itemType': DescribeTopRiskyResourcesResponseBodyDataContent },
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

export class DescribeTopRiskyResourcesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: DescribeTopRiskyResourcesResponseBodyData;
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
      data: DescribeTopRiskyResourcesResponseBodyData,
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

