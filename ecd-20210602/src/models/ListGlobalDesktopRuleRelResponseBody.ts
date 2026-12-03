// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListGlobalDesktopRuleRelResponseBodyDesktops extends $dara.Model {
  /**
   * @remarks
   * The binding status.
   * 
   * @example
   * binding
   */
  bindStatus?: string;
  /**
   * @remarks
   * Indicates whether the cloud desktop is operable.
   * 
   * @example
   * true
   */
  canOperate?: boolean;
  /**
   * @remarks
   * The number of vCPUs.
   * 
   * @example
   * 2
   */
  cpu?: number;
  /**
   * @remarks
   * The ID of the cloud desktop.
   * 
   * @example
   * ecd-gx2x1dhsmucyy****
   */
  desktopId?: string;
  /**
   * @remarks
   * The name of the cloud desktop.
   * 
   * @example
   * testDesktopName
   */
  desktopName?: string;
  /**
   * @remarks
   * The status of the cloud desktop.
   * 
   * @example
   * Running
   */
  desktopStatus?: string;
  /**
   * @remarks
   * The GPU memory of the cloud desktop.
   * 
   * @example
   * 1
   */
  gpuMemory?: number;
  /**
   * @remarks
   * The memory of the cloud desktop.
   * 
   * @example
   * 4096
   */
  memory?: number;
  /**
   * @remarks
   * The type of the operating system.
   * 
   * @example
   * Windows
   */
  osType?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the WUYING resource group.
   * 
   * @example
   * rg-bh5od1ed4or2z****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The name of the resource group.
   * 
   * @example
   * resource
   */
  resourceGroupName?: string;
  static names(): { [key: string]: string } {
    return {
      bindStatus: 'BindStatus',
      canOperate: 'CanOperate',
      cpu: 'Cpu',
      desktopId: 'DesktopId',
      desktopName: 'DesktopName',
      desktopStatus: 'DesktopStatus',
      gpuMemory: 'GpuMemory',
      memory: 'Memory',
      osType: 'OsType',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      resourceGroupName: 'ResourceGroupName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bindStatus: 'string',
      canOperate: 'boolean',
      cpu: 'number',
      desktopId: 'string',
      desktopName: 'string',
      desktopStatus: 'string',
      gpuMemory: 'number',
      memory: 'number',
      osType: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      resourceGroupName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGlobalDesktopRuleRelResponseBody extends $dara.Model {
  /**
   * @remarks
   * The execution result.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The details of the cloud desktops.
   */
  desktops?: ListGlobalDesktopRuleRelResponseBodyDesktops[];
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The page number of the current page in a paging query.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The maximum number of entries to return per page in a paging query.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 75F1CD18-42EE-5A1C-AB00-1068EC1*****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the operation is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of queried entries.
   * 
   * @example
   * 0
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      desktops: 'Desktops',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      desktops: { 'type': 'array', 'itemType': ListGlobalDesktopRuleRelResponseBodyDesktops },
      httpStatusCode: 'number',
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.desktops)) {
      $dara.Model.validateArray(this.desktops);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

