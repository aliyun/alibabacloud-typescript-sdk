// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SenderStatisticsByTagNameAndBatchIDRequest extends $dara.Model {
  /**
   * @remarks
   * The sender address. If you do not specify this parameter, all addresses are included.
   * 
   * @example
   * xxx
   */
  accountName?: string;
  /**
   * @remarks
   * For users with dedicated IP addresses, the dedicated IP address for which you want to query data. If you do not specify this parameter, data for all dedicated IP addresses is queried.
   * 
   * @example
   * xxx.xxx.xxx.xxx
   */
  dedicatedIp?: string;
  /**
   * @remarks
   * For users with dedicated IP addresses, the ID of the dedicated IP pool for which you want to query data. If you do not specify this parameter, data for all dedicated IP pools is queried.
   * 
   * @example
   * xxx
   */
  dedicatedIpPoolId?: string;
  /**
   * @remarks
   * The sender domain name.
   * 
   * @example
   * dmdomain.com
   */
  domain?: string;
  /**
   * @remarks
   * The end time. The time span between the start time and the end time cannot exceed 31 days. Format: yyyy-MM-dd.
   * 
   * This parameter is required.
   * 
   * @example
   * 2019-09-29
   */
  endTime?: string;
  /**
   * @remarks
   * For users with dedicated IP addresses, the email service provider (ESP) for which you want to query data. Valid values:
   * - gmail.com
   * - yahoo.com
   * - outlook.com
   * - icloud.com
   * - others: data for ESPs other than the preceding ones.
   * 
   * If you do not specify this parameter, data for all ESPs is queried.
   * 
   * @example
   * gmail.com
   */
  esp?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The start time. The time cannot be more than 90 days in the past. Format: yyyy-MM-dd.
   * 
   * This parameter is required.
   * 
   * @example
   * 2019-09-29
   */
  startTime?: string;
  /**
   * @remarks
   * The email tag. If you do not specify this parameter, all tags are included.
   * 
   * @example
   * xxx
   */
  tagName?: string;
  static names(): { [key: string]: string } {
    return {
      accountName: 'AccountName',
      dedicatedIp: 'DedicatedIp',
      dedicatedIpPoolId: 'DedicatedIpPoolId',
      domain: 'Domain',
      endTime: 'EndTime',
      esp: 'Esp',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      startTime: 'StartTime',
      tagName: 'TagName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountName: 'string',
      dedicatedIp: 'string',
      dedicatedIpPoolId: 'string',
      domain: 'string',
      endTime: 'string',
      esp: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      startTime: 'string',
      tagName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

