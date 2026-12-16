// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeTagKeysForExpressConnectRequest extends $dara.Model {
  /**
   * @remarks
   * The keyword of the tag key. Fuzzy match is supported. You can enter a keyword to query all tag keys that contain the keyword.
   * 
   * @example
   * keyword
   */
  keyword?: string;
  /**
   * @remarks
   * The number of entries to return per page in a paginated query. Valid values: **1** to **50**. Default value: **10**.
   * 
   * > If the specified value is greater than 50, the server processes it as 50. If the value is not specified or is less than or equal to 0, the server processes it as the default value 10.
   * 
   * @example
   * 20
   */
  maxResult?: number;
  /**
   * @remarks
   * The token for the next query. Valid values:
   * - If this is the first query or no next query is required, you do not need to specify this parameter.
   * - If a next query is required, set the value to the NextToken value returned by the previous API call.
   * 
   * @example
   * FFmyTO70tTpLG6I3FmYAXGKPd****
   */
  nextToken?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The region ID of the resource.
   * 
   * You can call the [DescribeRegions](https://help.aliyun.com/document_detail/36063.html) operation to obtain the region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The resource ID. You can specify up to 20 resource IDs.
   */
  resourceId?: string[];
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The resource type. Valid values:
   * - **PHYSICALCONNECTION**: Express Connect circuit instance.
   * - **VIRTUALBORDERROUTER**: Virtual Border Router.
   * - **ROUTERINTERFACE**: VBR connection.
   * - **TRAFFICQOS**: QoS policy.
   * 
   * > This parameter is conditionally required. If you specify **ResourceId**, you must also specify this parameter. Otherwise, the service returns a MissingParameter (400) error. If you do not specify ResourceId, you can omit this parameter, which indicates that tag keys for all resource types are queried.
   * 
   * @example
   * PHYSICALCONNECTION
   */
  resourceType?: string;
  static names(): { [key: string]: string } {
    return {
      keyword: 'Keyword',
      maxResult: 'MaxResult',
      nextToken: 'NextToken',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      regionId: 'RegionId',
      resourceId: 'ResourceId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      resourceType: 'ResourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keyword: 'string',
      maxResult: 'number',
      nextToken: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      regionId: 'string',
      resourceId: { 'type': 'array', 'itemType': 'string' },
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      resourceType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.resourceId)) {
      $dara.Model.validateArray(this.resourceId);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

