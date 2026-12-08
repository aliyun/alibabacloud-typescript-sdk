// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeResourcesRequest extends $dara.Model {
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
   * The filter for rules with failed scores.
   * 
   * @example
   * rule-000c***yc9
   */
  failedRuleTemplate?: string;
  /**
   * @remarks
   * The number of entries per page for a paged query. Maximum value: 100. Default value: If the value is not set or is less than 10, the default value is 10. If the value is greater than 100, the default value is 100.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. If there is a next page, this field has a return value. If this parameter returns data, a next page exists. Use the returned NextToken as a request parameter to obtain the next page of data. Repeat until the return value is Null, which indicates that all data has been retrieved.
   * 
   * @example
   * cae**********699
   */
  nextToken?: string;
  /**
   * @remarks
   * The resource ARN. You can specify multiple resource ARNs separated by commas (,).
   * 
   * @example
   * acs:ecs:cn-hangzhou:123***7890:instance/i-123***7890
   */
  resourceArn?: string;
  /**
   * @remarks
   * The resource category ID. You can specify multiple resource category IDs separated by commas (,).
   * 
   * @example
   * rc-000***123
   */
  resourceCategoryId?: string;
  /**
   * @remarks
   * The resource ID. For example, if the resource to query is an instance, this parameter can be understood as the InstanceId.
   * 
   * @example
   * i-0003***110
   */
  resourceId?: string;
  /**
   * @remarks
   * The list of resource owner IDs. This parameter is used in cross-account scenarios. If left empty, data of the current account is retrieved by default.
   * 
   * @example
   * [123***7890]
   */
  resourceOwnerIds?: number[];
  /**
   * @remarks
   * The resource region ID.
   * 
   * @example
   * cn-hangzhou
   */
  resourceRegionId?: string;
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
   * The sort field.
   * 
   * @example
   * protectionScore
   */
  sortBy?: string;
  /**
   * @remarks
   * The sort order. Valid values: ASC (ascending) and DESC (descending).
   * 
   * @example
   * ASC
   */
  sortOrder?: string;
  /**
   * @remarks
   * The storage class.
   * 
   * @example
   * ARCHIVE
   */
  storageClass?: string;
  static names(): { [key: string]: string } {
    return {
      dataRedundancyType: 'DataRedundancyType',
      failedRuleTemplate: 'FailedRuleTemplate',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      resourceArn: 'ResourceArn',
      resourceCategoryId: 'ResourceCategoryId',
      resourceId: 'ResourceId',
      resourceOwnerIds: 'ResourceOwnerIds',
      resourceRegionId: 'ResourceRegionId',
      resourceType: 'ResourceType',
      sortBy: 'SortBy',
      sortOrder: 'SortOrder',
      storageClass: 'StorageClass',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataRedundancyType: 'string',
      failedRuleTemplate: 'string',
      maxResults: 'number',
      nextToken: 'string',
      resourceArn: 'string',
      resourceCategoryId: 'string',
      resourceId: 'string',
      resourceOwnerIds: { 'type': 'array', 'itemType': 'number' },
      resourceRegionId: 'string',
      resourceType: 'string',
      sortBy: 'string',
      sortOrder: 'string',
      storageClass: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.resourceOwnerIds)) {
      $dara.Model.validateArray(this.resourceOwnerIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

