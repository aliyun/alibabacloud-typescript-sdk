// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgentlessAssetRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the current page for paging in a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The cloud disk type. Valid values:
   * 
   * - **system**: system cloud disk
   * 
   * - **data**: data cloud disk
   * 
   * @example
   * data
   */
  diskType?: string;
  /**
   * @remarks
   * The ID of the asset instance.
   * 
   * @example
   * s-bp1g6wxdwps7s9dz****
   */
  instanceId?: string;
  /**
   * @remarks
   * The list of asset instance IDs to query.
   */
  instanceIds?: string[];
  /**
   * @remarks
   * The name of the asset instance.
   * 
   * @example
   * ca_cpm_******
   */
  instanceName?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page for paging in a paged query.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The operating system type.
   * 
   * @example
   * CentOS
   */
  platform?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud account that belongs to the member accounts in the resource folder.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-beijing
   */
  scanRegionId?: string;
  /**
   * @remarks
   * The object type to scan. Valid values:
   * 
   * - **3**: user snapshot
   * 
   * - **4**: custom image
   * 
   * This parameter is required. If it is not provided, the service returns InvalidTargetTypeParam (HTTP 400).
   * 
   * @example
   * 1
   */
  targetType?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      diskType: 'DiskType',
      instanceId: 'InstanceId',
      instanceIds: 'InstanceIds',
      instanceName: 'InstanceName',
      pageSize: 'PageSize',
      platform: 'Platform',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      scanRegionId: 'ScanRegionId',
      targetType: 'TargetType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      diskType: 'string',
      instanceId: 'string',
      instanceIds: { 'type': 'array', 'itemType': 'string' },
      instanceName: 'string',
      pageSize: 'number',
      platform: 'string',
      resourceDirectoryAccountId: 'number',
      scanRegionId: 'string',
      targetType: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.instanceIds)) {
      $dara.Model.validateArray(this.instanceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

