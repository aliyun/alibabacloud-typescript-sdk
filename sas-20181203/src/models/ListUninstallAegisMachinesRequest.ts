// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUninstallAegisMachinesRequest extends $dara.Model {
  /**
   * @remarks
   * The number of the page to return. Default value: **1**.
   * 
   * @example
   * 4
   */
  currentPage?: number;
  /**
   * @remarks
   * The operating system.
   * > You can call the [DescribeCriteria](~~DescribeCriteria~~) operation and set **Name** to **osType** to query the supported operating systems from the **Values** field.
   * 
   * @example
   * linux
   */
  os?: string;
  /**
   * @remarks
   * The Settings for paging in a paged query specify the number of backup files to return on each page. Default value: **5**, which indicates that 5 backup files are displayed on each page.
   * 
   * @example
   * 5
   */
  pageSize?: number;
  /**
   * @remarks
   * The region where the server resides.
   * 
   * > You can call the [DescribeCriteria](~~DescribeCriteria~~) operation and set **Name** to **regionId** to query the supported regions from the **Values** field.
   * 
   * @example
   * cn-hangzhou
   */
  regionIdStr?: string;
  /**
   * @remarks
   * The region where the server resides.
   * 
   * > You can call the [DescribeCriteria](~~DescribeCriteria~~) operation and set **Name** to **regionId** to query the supported regions from the **Values** field.
   * 
   * @example
   * cn-hangzhou
   */
  regionNo?: string;
  /**
   * @remarks
   * The asset information to query. You can set this parameter to the asset name or public IP address.
   * 
   * @example
   * 172.20.XX.XX
   */
  remark?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 180.113.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The server vendor. Valid values:
   * 
   * - **0**: Alibaba Cloud asset
   * - **1**: non-Alibaba Cloud asset
   * - **2**: IDC asset
   * - **3**, **4**, **5**, and **7**: asset from another cloud provider
   * - **8**: lightweight asset
   * 
   * @example
   * 0
   */
  vendor?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      os: 'Os',
      pageSize: 'PageSize',
      regionIdStr: 'RegionIdStr',
      regionNo: 'RegionNo',
      remark: 'Remark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      os: 'string',
      pageSize: 'number',
      regionIdStr: 'string',
      regionNo: 'string',
      remark: 'string',
      resourceDirectoryAccountId: 'number',
      sourceIp: 'string',
      vendor: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

