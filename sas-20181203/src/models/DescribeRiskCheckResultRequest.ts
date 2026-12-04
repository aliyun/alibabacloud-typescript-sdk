// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRiskCheckResultRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the type of the Alibaba Cloud service to query. For more information about the risk check items corresponding to each service type, see the risk check item table after the response parameters in this topic.
   * 
   * @example
   * RDS
   */
  assetType?: string;
  /**
   * @remarks
   * Specifies the page number of the returned page. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies the type of the check item to query. Valid values:
   * - **1**: Identity authentication and permissions
   * - **2**: Network access control
   * - **3**: Log audit
   * - **4**: Data security
   * - **5**: Monitoring and alerting
   * - **6**: Basic security protection
   * 
   * > If you do not specify the check item type, all check item types are queried by default.
   * 
   * @example
   * 1
   */
  groupId?: number;
  /**
   * @remarks
   * The IDs of the check items. For more information about the risk check items corresponding to the IDs, see the risk check item table after the response parameters in this topic.
   * 
   * @example
   * 1
   */
  itemIds?: string[];
  /**
   * @remarks
   * Specifies the language of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The name of the check item. For more information about the check item names and the corresponding risk check items, see the risk check item table after the response parameters in this topic.
   * 
   * @example
   * ALB_NetWorkAccessControl
   */
  name?: string;
  /**
   * @remarks
   * The number of check results to display on each page during a paged query. Default value: **20**, which indicates that 20 check results are displayed on each page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * Specifies the enabling status of the check item. Valid values:
   * 
   * - **enabled**: Enabled
   * - **disabled**: Disabled
   * 
   * @example
   * enabled
   */
  queryFlag?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * Specifies the risk level of the check item to query. Valid values:
   * 
   * - **high**: High
   * - **medium**: Medium
   * - **low**: Low
   * 
   * @example
   * high
   */
  riskLevel?: string;
  /**
   * @remarks
   * The IP address of the access source.
   * 
   * @example
   * 1.2.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * Specifies the status of the check result. Valid values:
   * - **pass**: Passed  
   * - **failed**: Failed 
   * - **running**: Running  
   * - **waiting**: Waiting 
   * - **ignored**: Ignored  
   * - **falsePositive**: Marked as false positive
   * 
   * @example
   * pass
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      assetType: 'AssetType',
      currentPage: 'CurrentPage',
      groupId: 'GroupId',
      itemIds: 'ItemIds',
      lang: 'Lang',
      name: 'Name',
      pageSize: 'PageSize',
      queryFlag: 'QueryFlag',
      resourceOwnerId: 'ResourceOwnerId',
      riskLevel: 'RiskLevel',
      sourceIp: 'SourceIp',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetType: 'string',
      currentPage: 'number',
      groupId: 'number',
      itemIds: { 'type': 'array', 'itemType': 'string' },
      lang: 'string',
      name: 'string',
      pageSize: 'number',
      queryFlag: 'string',
      resourceOwnerId: 'number',
      riskLevel: 'string',
      sourceIp: 'string',
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.itemIds)) {
      $dara.Model.validateArray(this.itemIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

