// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeOfflineMachinesRequest extends $dara.Model {
  /**
   * @remarks
   * The number of the page to return. Default value: **1**, which indicates that the first page is returned.
   * 
   * @example
   * 4
   */
  currentPage?: number;
  /**
   * @remarks
   * The operating system.
   * > You can call the [DescribeCriteria](~~DescribeCriteria~~) operation and set **Name** to **osType** to obtain the supported operating systems from the **Values** field.
   * 
   * @example
   * linux
   */
  os?: string;
  /**
   * @remarks
   * The number of backup files to return on each page. In the paging Settings for a paged query, the default value is **5**, which indicates that 5 backup files are displayed on each page.
   * 
   * @example
   * 5
   */
  pageSize?: number;
  /**
   * @remarks
   * The region where the server resides.
   * 
   * > You can call the [DescribeCriteria](~~DescribeCriteria~~) operation and set **Name** to **regionId** to obtain the supported regions from the **Values** field.
   * 
   * @example
   * cn-hangzhou
   */
  regionIdStr?: string;
  /**
   * @remarks
   * The region where the server resides.
   * 
   * > You can call the [DescribeCriteria](~~DescribeCriteria~~) operation and set **Name** to **regionId** to obtain the supported regions from the **Values** field.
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
  /**
   * @remarks
   * The ID of the member accounts (Alibaba Cloud account) in the resource folder.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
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
   * - **1**: Non-cloud asset
   * - **2**: IDC asset
   * - **3**, **4**, **5**, **7**: Other cloud asset
   * - **8**: Lightweight asset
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

