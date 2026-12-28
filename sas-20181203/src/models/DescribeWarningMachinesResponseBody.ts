// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeWarningMachinesResponseBodyWarningMachines extends $dara.Model {
  /**
   * @remarks
   * The type of the cloud service asset.
   * 
   * > You can call the [ListCloudAssetInstances](~~ListCloudAssetInstances~~) operation to query the type of the cloud service asset.
   * 
   * @example
   * 0
   */
  assetType?: string;
  /**
   * @remarks
   * The authorization version of the asset. Valid values:
   * 
   * - **1**: Free Edition
   * - **6**: Anti-virus Edition
   * - **5**: Advanced Edition
   * - **3**: Enterprise Edition
   * - **7**: Ultimate Edition
   * - **10**: Value-added Service Edition
   * 
   * @example
   * 7
   */
  authVersion?: number;
  /**
   * @remarks
   * Specifies whether the asset is bound to an authorization. Valid values:
   * 
   * - **true**: The asset is bound to an authorization.
   * - **false**: The asset is not bound to an authorization.
   * 
   * @example
   * true
   */
  bind?: boolean;
  /**
   * @remarks
   * The container ID.
   * 
   * @example
   * 48a6d9a92435a13ad573372c3f3c63b7e04d106458141df9f92155709d******
   */
  containerId?: string;
  /**
   * @remarks
   * The container name.
   * 
   * @example
   * redis
   */
  containerName?: string;
  /**
   * @remarks
   * The number of **high-risk** check items on the server.
   * 
   * @example
   * 10
   */
  highWarningCount?: number;
  /**
   * @remarks
   * The instance ID of the server.
   * 
   * @example
   * i-m5ee8b9nr3h30mhb****
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the server instance.
   * 
   * @example
   * oracle-win-00****
   */
  instanceName?: string;
  /**
   * @remarks
   * The public IP address of the server.
   * 
   * @example
   * 1.2.XX.XX
   */
  internetIp?: string;
  /**
   * @remarks
   * The private IP address of the server.
   * 
   * @example
   * 1.2.XX.XX
   */
  intranetIp?: string;
  /**
   * @remarks
   * The number of **low-risk** check items on the server.
   * 
   * @example
   * 3
   */
  lowWarningCount?: number;
  /**
   * @remarks
   * The number of **medium-risk** check items on the server.
   * 
   * @example
   * 2
   */
  mediumWarningCount?: number;
  /**
   * @remarks
   * Specifies whether the client is online. Valid values:
   * - **true**: Online.
   * - **false**: Offline.
   * 
   * @example
   * true
   */
  online?: boolean;
  /**
   * @remarks
   * The number of check items that the server passed.
   * 
   * @example
   * 10
   */
  passCount?: number;
  /**
   * @remarks
   * Specifies whether the server has ports exposed to the Internet. Valid values:
   * 
   * - **true**: The server has ports exposed to the Internet.
   * 
   * - **false**: The server does not have ports exposed to the Internet.
   * 
   * @example
   * true
   */
  portOpen?: boolean;
  /**
   * @remarks
   * The region ID of the server.
   * 
   * @example
   * cn-qingdao
   */
  regionId?: string;
  /**
   * @remarks
   * The verification status of the risk item after the baseline check risk item is fixed. Valid values:
   * 
   * - **1**: Completed 
   * 
   * - **2**: Verifying
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The UUID of the server on which the baseline check is performed.
   * 
   * @example
   * 9888955c-0076-49da-bd9c-34f5492b****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      assetType: 'AssetType',
      authVersion: 'AuthVersion',
      bind: 'Bind',
      containerId: 'ContainerId',
      containerName: 'ContainerName',
      highWarningCount: 'HighWarningCount',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      internetIp: 'InternetIp',
      intranetIp: 'IntranetIp',
      lowWarningCount: 'LowWarningCount',
      mediumWarningCount: 'MediumWarningCount',
      online: 'Online',
      passCount: 'PassCount',
      portOpen: 'PortOpen',
      regionId: 'RegionId',
      status: 'Status',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetType: 'string',
      authVersion: 'number',
      bind: 'boolean',
      containerId: 'string',
      containerName: 'string',
      highWarningCount: 'number',
      instanceId: 'string',
      instanceName: 'string',
      internetIp: 'string',
      intranetIp: 'string',
      lowWarningCount: 'number',
      mediumWarningCount: 'number',
      online: 'boolean',
      passCount: 'number',
      portOpen: 'boolean',
      regionId: 'string',
      status: 'number',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeWarningMachinesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of server entries returned on the current page in a paging query.
   * 
   * @example
   * 10
   */
  count?: number;
  /**
   * @remarks
   * The page number of the current page in a paging query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The number of server entries returned per page in a paging query. Default value: **10**, which indicates that 10 server entries are returned per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 6E4CBE87-E887-5AF1-86D2-78EB4AA3E771
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of returned server entries.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  /**
   * @remarks
   * The details of the servers.
   */
  warningMachines?: DescribeWarningMachinesResponseBodyWarningMachines[];
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
      warningMachines: 'WarningMachines',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
      warningMachines: { 'type': 'array', 'itemType': DescribeWarningMachinesResponseBodyWarningMachines },
    };
  }

  validate() {
    if(Array.isArray(this.warningMachines)) {
      $dara.Model.validateArray(this.warningMachines);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

