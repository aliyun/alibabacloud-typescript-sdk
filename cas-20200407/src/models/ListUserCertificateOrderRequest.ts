// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUserCertificateOrderRequest extends $dara.Model {
  /**
   * @remarks
   * The current page number for pagination.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The keyword for fuzzy search, which matches domain names or corresponding resource IDs.
   * 
   * @example
   * cert-instanceId
   */
  keyword?: string;
  /**
   * @remarks
   * The resource type. Default value: **CPACK**. Valid values:
   * 
   * - **CPACK**: Virtual resource order. Only orders generated from quotas are returned.
   * - **BUY**: Sales order. Only orders generated from sales are returned. You can ignore this type in most cases.
   * - **UPLOAD**: Uploaded certificate. Only uploaded certificates are returned.
   * - **CERT**: Certificate. Both issued and uploaded certificates are returned.
   * 
   * @example
   * CPACK
   */
  orderType?: string;
  /**
   * @remarks
   * The resource group ID. You can obtain the ID by calling the [ListResources](https://help.aliyun.com/document_detail/2716559.html) operation.
   * 
   * @example
   * rg-ae******4wia
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The number of entries to return on each page. Default value: 50.
   * 
   * @example
   * 10
   */
  showSize?: number;
  /**
   * @remarks
   * The order status. Valid values:
   * 
   * - **PAYED**: Pending application. This value is valid when OrderType is set to CPACK or BUY.
   * - **CHECKING**: Under review. This value is valid when OrderType is set to CPACK or BUY.
   * - **CHECKED_FAIL**: Review failed. This value is valid when OrderType is set to CPACK or BUY.
   * - **ISSUED**: Issued.
   * - **WILLEXPIRED**: Expiring soon.
   * - **EXPIRED**: Expired.
   * - **NOTACTIVATED**: Not activated. This value is valid when OrderType is set to CPACK or BUY.
   * - **REVOKED**: Revoked. This value is valid when OrderType is set to CPACK or BUY.
   * 
   * If OrderType is set to CERT or UPLOAD and Status is left empty, valid certificates, including issued and expiring certificates, are returned by default. If OrderType is set to CPACK or BUY and Status is left empty, all orders are returned by default.
   * 
   * @example
   * ISSUED
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      keyword: 'Keyword',
      orderType: 'OrderType',
      resourceGroupId: 'ResourceGroupId',
      showSize: 'ShowSize',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      keyword: 'string',
      orderType: 'string',
      resourceGroupId: 'string',
      showSize: 'number',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

