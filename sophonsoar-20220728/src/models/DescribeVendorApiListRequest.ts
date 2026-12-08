// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeVendorApiListRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the Alibaba Cloud product API. Fuzzy search is supported.
   * 
   * @example
   * AddAssetCleanConfig
   */
  apiName?: string;
  /**
   * @remarks
   * The keyword.
   * 
   * @example
   * Create
   */
  keyWord?: string;
  /**
   * @remarks
   * The page number of the current page. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The product code of the vendor. Valid values:
   * - **waf**: Web Application Firewall (WAF).
   * - **cfw**: Cloud Firewall.
   * 
   * @example
   * waf
   */
  productCode?: string;
  /**
   * @remarks
   * The vendor code. Valid values:
   * - **Tencent**: Tencent.
   * - **HUAWEICLOUD:** Huawei.
   * - **Azure**: Microsoft Azure.
   * - **AWS**: Amazon Web Services.
   * - **Chaitin**: Chaitin.
   * 
   * @example
   * Azure
   */
  vendorCode?: string;
  static names(): { [key: string]: string } {
    return {
      apiName: 'ApiName',
      keyWord: 'KeyWord',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      productCode: 'ProductCode',
      vendorCode: 'VendorCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiName: 'string',
      keyWord: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      productCode: 'string',
      vendorCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

