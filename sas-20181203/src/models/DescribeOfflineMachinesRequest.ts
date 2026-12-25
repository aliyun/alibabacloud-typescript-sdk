// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeOfflineMachinesRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the page number from which to start displaying the query results. Default value: **1**, which indicates that the results are displayed starting from the first page.
   * 
   * @example
   * 4
   */
  currentPage?: number;
  /**
   * @remarks
   * The operating system.
   * > You can call the [DescribeCriteria](~~DescribeCriteria~~) operation and obtain the supported operating systems from the **Values** of the item whose **Name** is **osType**.
   * 
   * @example
   * linux
   */
  os?: string;
  /**
   * @remarks
   * Specifies the number of backup files to display on each page in a paged query. Default value: **5**, which indicates that 5 backup files are displayed on each page.
   * 
   * @example
   * 5
   */
  pageSize?: number;
  /**
   * @remarks
   * The region where the server is located.
   * 
   * > You can call the [DescribeCriteria](~~DescribeCriteria~~) operation and obtain the supported regions from the **Values** of the item whose **Name** is **regionId**.
   * 
   * @example
   * cn-hangzhou
   */
  regionIdStr?: string;
  /**
   * @remarks
   * The region where the server is located.
   * 
   * > You can call the [DescribeCriteria](~~DescribeCriteria~~) operation and obtain the supported regions from the **Values** of the item whose **Name** is **regionId**.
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
   * The IP address of the access source.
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
   * - **1**: asset outside Alibaba Cloud
   * - **2**: IDC asset
   * - **3**, **4**, **5**, and **7**: assets on other clouds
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

