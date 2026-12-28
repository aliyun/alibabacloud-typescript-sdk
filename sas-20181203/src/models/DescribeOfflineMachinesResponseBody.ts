// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeOfflineMachinesResponseBodyMachineList extends $dara.Model {
  /**
   * @remarks
   * The ID of the server instance.
   * 
   * @example
   * sas-bdrvxb4b****
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the server instance.
   * 
   * @example
   * sql-test-001
   */
  instanceName?: string;
  /**
   * @remarks
   * The public IP address of the server.
   * 
   * @example
   * 120.79.XX.XX
   */
  internetIp?: string;
  /**
   * @remarks
   * The private IP address of the server.
   * 
   * @example
   * 192.168.XX.XX
   */
  intranetIp?: string;
  /**
   * @remarks
   * The region where the server resides.
   * 
   * @example
   * cn-hangzhou
   */
  machineRegion?: string;
  /**
   * @remarks
   * The operating system of the server. Valid values:
   * 
   * - **linux**: Linux
   * 
   * - **windows**: Windows
   * 
   * - **windows-2003**: Windows 2003
   * 
   * @example
   * linux
   */
  os?: string;
  /**
   * @remarks
   * The ID of the region where the server resides.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * The UUID of the server.
   * 
   * @example
   * 6d5b361f-958d-48a8-a9d2-d6e82c1****
   */
  uuid?: string;
  /**
   * @remarks
   * The server vendor. Valid values:
   * 
   * - **0**: Alibaba Cloud asset
   * - **1**: Non-cloud asset
   * - **2**: IDC asset
   * - **3**, **4**, **5**, **7**: Other cloud asset
   * - **8**: Lightweight asset
   * 
   * @example
   * 0
   */
  vendor?: number;
  /**
   * @remarks
   * The name of the server service provider. Valid values:
   * - **ALIYUN**: Alibaba Cloud
   * - **OUT**: Non-Alibaba Cloud asset
   * - **IDC**: IDC
   * - **TENCENT**: Other cloud
   * - **HUAWEICLOUD**: Other cloud
   * - **Microsoft**: Other cloud
   * - **AWS**: Other cloud
   * - **TRIPARTITE**: Simple application server
   * 
   * @example
   * ALIYUN
   */
  vendorName?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      internetIp: 'InternetIp',
      intranetIp: 'IntranetIp',
      machineRegion: 'MachineRegion',
      os: 'Os',
      regionId: 'RegionId',
      uuid: 'Uuid',
      vendor: 'Vendor',
      vendorName: 'VendorName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      instanceName: 'string',
      internetIp: 'string',
      intranetIp: 'string',
      machineRegion: 'string',
      os: 'string',
      regionId: 'string',
      uuid: 'string',
      vendor: 'number',
      vendorName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeOfflineMachinesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The current page number displayed during a paged query. This parameter is used for paging.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The list of server information.
   */
  machineList?: DescribeOfflineMachinesResponseBodyMachineList[];
  /**
   * @remarks
   * The maximum number of entries displayed per page during a paged query. This parameter is used for paging.
   * 
   * @example
   * 5
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 7E0618A9-D5EF-4220-9471-C42B5E92719F
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries returned.
   * 
   * @example
   * 44
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      machineList: 'MachineList',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      machineList: { 'type': 'array', 'itemType': DescribeOfflineMachinesResponseBodyMachineList },
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.machineList)) {
      $dara.Model.validateArray(this.machineList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

