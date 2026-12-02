// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QuerySendStatisticsRequest extends $dara.Model {
  /**
   * @remarks
   * The end date. Format: yyyyMMdd.
   * 
   * This parameter is required.
   * 
   * @example
   * 20201003
   */
  endDate?: string;
  /**
   * @remarks
   * The scope of SMS sending. Valid values:
   * 
   * - **1**: Domestic SMS sending records.
   * 
   * - **2**: International/Hong Kong, Macao, and Taiwan SMS sending records.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  isGlobe?: number;
  ownerId?: number;
  /**
   * @remarks
   * The current page number.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageIndex?: number;
  /**
   * @remarks
   * The number of entries to return on each page. Valid values: **1** to **50**.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The signature name.
   * 
   * @example
   * Alibaba Cloud Platform
   */
  signName?: string;
  /**
   * @remarks
   * The specification code of Short Message Service.
   */
  skuCode?: string;
  /**
   * @remarks
   * The start date. Format: yyyyMMdd.
   * 
   * This parameter is required.
   * 
   * @example
   * 20201002
   */
  startDate?: string;
  /**
   * @remarks
   * The templatetype. Valid values:
   * 
   * - **0**: Authenticate code.
   * 
   * - **1**: Notification message.
   * 
   * - **2**: Promotional message. Supported only for enterprise customers.
   * 
   * - **3**: International/Hong Kong, Macao, and Taiwan message. Supported only for enterprise customers.
   * 
   * - **7**: Digital message.
   * 
   * @example
   * 0
   */
  templateType?: number;
  static names(): { [key: string]: string } {
    return {
      endDate: 'EndDate',
      isGlobe: 'IsGlobe',
      ownerId: 'OwnerId',
      pageIndex: 'PageIndex',
      pageSize: 'PageSize',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      signName: 'SignName',
      skuCode: 'SkuCode',
      startDate: 'StartDate',
      templateType: 'TemplateType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endDate: 'string',
      isGlobe: 'number',
      ownerId: 'number',
      pageIndex: 'number',
      pageSize: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      signName: 'string',
      skuCode: 'string',
      startDate: 'string',
      templateType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

