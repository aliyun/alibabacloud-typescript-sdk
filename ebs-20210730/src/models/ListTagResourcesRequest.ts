// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTagResourcesRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key used to exactly match EBS resources. The tag key must be 1 to 128 characters in length. Valid values of N: 1 to 20.
   * 
   * Usage notes for the `Tag.N` parameter: This parameter is used to exactly match EBS resources that are bound to specific tags. It consists of a key-value pair.
   * 
   * - If you specify only `Tag.N.Key`, all resources associated with the tag key are returned.
   * 
   * - If you specify only `Tag.N.Value`, the `InvalidParameter.TagValue` error is returned.
   * 
   * - If you specify multiple tag key-value pairs, only the EBS resources that meet all the tag key-value pairs are returned.
   * 
   * @example
   * tag-key
   */
  key?: string;
  /**
   * @remarks
   * The tag value used to exactly match EBS resources. The tag value must be 1 to 128 characters in length. Valid values of N: 1 to 20.
   * 
   * @example
   * tag-value
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTagResourcesRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, but you must make sure that it is unique among different requests. The **ClientToken** parameter can contain only ASCII characters and cannot exceed 64 characters in length. For more information, see [How to ensure idempotence](https://help.aliyun.com/document_detail/25693.html).
   * 
   * @example
   * 0c593ea1-3bea-11e9-b96b-88e9fe63****
   */
  clientToken?: string;
  /**
   * @remarks
   * The token used to start the next query.
   * 
   * @example
   * token123
   */
  nextToken?: string;
  /**
   * @remarks
   * The region ID of the resource. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/25609.html) operation to query the most recent region list.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The resource IDs. You can specify up to 50 resource IDs.
   * 
   * **You must specify at least one of ResourceId.N and Tag.N**. If neither is specified, the request fails due to missing query conditions and returns the MissingParameter.ResourceIdsOrTags error. If you specify both Tag.N and ResourceId.N, the response includes only the EBS resources that meet both conditions.
   * 
   * @example
   * ["pair-cn-c4d2t7f****"]
   */
  resourceId?: string[];
  /**
   * @remarks
   * The resource type. Valid values:
   * 
   * - dedicatedblockstoragecluster: dedicated block storage cluster.
   * - diskreplicapair: asynchronous replication relationship.
   * - diskreplicagroup: consistency replication group.
   * 
   * This parameter is required.
   * 
   * @example
   * diskreplicagroup
   */
  resourceType?: string;
  /**
   * @remarks
   * The tags. You can specify up to 20 tags.
   * 
   * **You must specify at least one of Tag.N and ResourceId.N**. If neither is specified, the request fails due to missing query conditions and returns the MissingParameter.ResourceIdsOrTags error. If you specify both Tag.N and ResourceId.N, the response includes only the EBS resources that meet both conditions.
   */
  tag?: ListTagResourcesRequestTag[];
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      nextToken: 'NextToken',
      regionId: 'RegionId',
      resourceId: 'ResourceId',
      resourceType: 'ResourceType',
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      nextToken: 'string',
      regionId: 'string',
      resourceId: { 'type': 'array', 'itemType': 'string' },
      resourceType: 'string',
      tag: { 'type': 'array', 'itemType': ListTagResourcesRequestTag },
    };
  }

  validate() {
    if(Array.isArray(this.resourceId)) {
      $dara.Model.validateArray(this.resourceId);
    }
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

