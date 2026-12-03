// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTrackListByMailFromAndTagNameRequest extends $dara.Model {
  /**
   * @remarks
   * The sender address.
   * 
   * > If you do not specify this parameter, all addresses are queried. If TagName is specified, this parameter cannot be empty.
   * 
   * @example
   * e-service@amegroups.cn
   */
  accountName?: string;
  /**
   * @remarks
   * The ID of the configuration set.
   * 
   * @example
   * a3xxxfee-f95e-459c-a15e-fd5xxxxxx1ba
   */
  configSetId?: string;
  /**
   * @remarks
   * The dedicated IP address. For users with dedicated IP addresses, this parameter is used to query data for a specific dedicated IP address.
   * 
   * If you do not specify this parameter, all data is queried by default.
   * 
   * @example
   * 115.124.21.89
   */
  dedicatedIp?: string;
  /**
   * @remarks
   * The ID of the dedicated IP pool. For users with dedicated IP addresses, this parameter is used to query data for a specific dedicated IP pool.
   * 
   * If you do not specify this parameter, all data is queried by default.
   * 
   * @example
   * 55xxxcff-ff22-4c00-854b-8997xxxxxx3a
   */
  dedicatedIpPoolId?: string;
  /**
   * @remarks
   * The end time. The time span between the start time and the end time cannot exceed 15 days. Format: yyyy-MM-dd.
   * 
   * This parameter is required.
   * 
   * @example
   * 2019-09-29
   */
  endTime?: string;
  /**
   * @remarks
   * The Email Service Provider (ESP). For users with dedicated IP addresses, this parameter is used to query data for a specific ESP. Valid values:
   * - gmail.com
   * - yahoo.com
   * - outlook.com
   * - icloud.com
   * - others: Data of ESPs other than the preceding ones.
   * 
   * If you do not specify this parameter, all data is queried by default.
   * 
   * @example
   * gmail.com
   */
  esp?: string;
  /**
   * @remarks
   * **[Deprecated]** The value is 0 for the first query and fixed to 1 for subsequent queries. A value of 1 indicates a paging query in chronological order.
   * 
   * @example
   * **[Deprecated]**
   */
  offset?: string;
  /**
   * @remarks
   * **[Deprecated]** Used for pagination. Do not set this parameter for the first query. For subsequent queries, set this parameter to the value of OffsetCreateTime in the previous response.
   * 
   * @example
   * **[Deprecated]**
   */
  offsetCreateTime?: string;
  /**
   * @remarks
   * **[Deprecated]**
   * 
   * @example
   * **[Deprecated]**
   */
  offsetCreateTimeDesc?: string;
  ownerId?: number;
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNumber?: string;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The start time. The time cannot be earlier than 30 days ago. Format: yyyy-MM-dd.
   * 
   * This parameter is required.
   * 
   * @example
   * 2019-09-29
   */
  startTime?: string;
  /**
   * @remarks
   * The email tag. If you do not specify this parameter, all tags are queried.
   * 
   * @example
   * Subscription
   */
  tagName?: string;
  /**
   * @remarks
   * **[Deprecated]**
   * 
   * @example
   * **[Deprecated]**
   */
  total?: string;
  static names(): { [key: string]: string } {
    return {
      accountName: 'AccountName',
      configSetId: 'ConfigSetId',
      dedicatedIp: 'DedicatedIp',
      dedicatedIpPoolId: 'DedicatedIpPoolId',
      endTime: 'EndTime',
      esp: 'Esp',
      offset: 'Offset',
      offsetCreateTime: 'OffsetCreateTime',
      offsetCreateTimeDesc: 'OffsetCreateTimeDesc',
      ownerId: 'OwnerId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      startTime: 'StartTime',
      tagName: 'TagName',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountName: 'string',
      configSetId: 'string',
      dedicatedIp: 'string',
      dedicatedIpPoolId: 'string',
      endTime: 'string',
      esp: 'string',
      offset: 'string',
      offsetCreateTime: 'string',
      offsetCreateTimeDesc: 'string',
      ownerId: 'number',
      pageNumber: 'string',
      pageSize: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      startTime: 'string',
      tagName: 'string',
      total: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

