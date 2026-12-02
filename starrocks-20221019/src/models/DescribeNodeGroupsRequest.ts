// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNodeGroupsRequestTags extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * k1
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * v1
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'key',
      value: 'value',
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

export class DescribeNodeGroupsRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * c-718fb04c7112****
   */
  clusterId?: string;
  /**
   * @remarks
   * Specifies whether to query the IDs of storage volumes bound to a specified KV compute group. This parameter takes effect only when a single KV compute group is specified in NodeGroupIds.
   * 
   * @example
   * true
   */
  includeStorageVolumeIds?: boolean;
  /**
   * @remarks
   * The page number for paging. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page for paging. Default value: 10.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The compute group type. Valid values:
   * 
   * - FE
   * - BE
   * - CN
   * - OBSERVER
   * - AGENT
   * 
   * @example
   * FE
   */
  componentType?: string;
  /**
   * @remarks
   * **[Deprecated]** The instance ID.
   * 
   * @example
   * null
   */
  instanceId?: string;
  /**
   * @remarks
   * The list of compute group IDs to query.
   */
  nodeGroupIds?: string[];
  /**
   * @remarks
   * The compute group name.
   * 
   * @example
   * ng_1
   */
  nodeGroupName?: string;
  /**
   * @remarks
   * The compute group status. Valid values:
   * 
   * - UNPAID: Unpaid.
   * - PAID: Paid.
   * - CREATING_FAILED: Creation failed.
   * - CREATING: Creating.
   * - RUNNING: Running.
   * - MODIFYING_CONFIG: Modifying configurations.
   * - MODIFYING_TIMEZONE: Modifying the time zone.
   * - ELASTIC_SCALING_OUT: Elastically scaling out.
   * - ELASTIC_SCALING_IN: Elastically scaling in.
   * - SCALING_OUT: Scaling out.
   * - RESTARTING: Restarting.
   * - SCALING_IN: Scaling in.
   * - SCALING_UP: Scaling up.
   * - SCALING_DOWN: Scaling down.
   * - UPGRADING: Upgrading.
   * - ENABLE_PUBLIC_NETWORK: Enabling public network access.
   * - DISABLE_PUBLIC_NETWORK: Disabling public network access.
   * - SWITCH_AZ: Switching zones.
   * - DISABLE: Disabled.
   * - DELETING: Deleting.
   * - DELETED: Deleted.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  /**
   * @remarks
   * The list of tags.
   */
  tags?: DescribeNodeGroupsRequestTags[];
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      includeStorageVolumeIds: 'IncludeStorageVolumeIds',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      componentType: 'componentType',
      instanceId: 'instanceId',
      nodeGroupIds: 'nodeGroupIds',
      nodeGroupName: 'nodeGroupName',
      status: 'status',
      tags: 'tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      includeStorageVolumeIds: 'boolean',
      pageNumber: 'number',
      pageSize: 'number',
      componentType: 'string',
      instanceId: 'string',
      nodeGroupIds: { 'type': 'array', 'itemType': 'string' },
      nodeGroupName: 'string',
      status: 'string',
      tags: { 'type': 'array', 'itemType': DescribeNodeGroupsRequestTags },
    };
  }

  validate() {
    if(Array.isArray(this.nodeGroupIds)) {
      $dara.Model.validateArray(this.nodeGroupIds);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

