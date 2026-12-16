// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateTicket4AiProRequest extends $dara.Model {
  /**
   * @remarks
   * The account of the bound access user. This parameter is used in combination with AccountType when QuickBIUserId is not specified.
   * 
   * @example
   * test
   */
  accountName?: string;
  /**
   * @remarks
   * The account type of the user. Valid values:
   * - 1: Alibaba Cloud account
   * - 3: Quick BI custom account
   * - 4: DingTalk
   * - 5: RAM user
   * - 9: WeCom
   * 
   * @example
   * 1
   */
  accountType?: number;
  /**
   * @remarks
   * The ID of the AIPro embedding configuration. The configuration must exist, belong to the current organization, and have a status of 1.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  aiProId?: string;
  /**
   * @remarks
   * The custom pass-through parameter. If specified, the value must be a valid JSON string.
   * 
   * @example
   * test
   */
  customParam?: string;
  /**
   * @remarks
   * The validity period of the ticket, in minutes. Default value: 240. The value must be greater than 0.
   * 
   * @example
   * 22
   */
  expireTime?: number;
  /**
   * @remarks
   * The Quick BI user ID of the bound access user. You must specify either this parameter or the combination of AccountName and AccountType. <notice>If neither is specified, the creator of the configuration is bound by default.</notice>
   * 
   * @example
   * test
   */
  quickBIUserId?: string;
  /**
   * @remarks
   * The custom system identifier. The length must be less than 150 characters.
   * 
   * @example
   * test
   */
  systemUid?: string;
  /**
   * @remarks
   * The number of times the ticket can be used. Default value: 1. Valid values: 1 to 99999.
   * 
   * @example
   * 1
   */
  ticketNum?: number;
  static names(): { [key: string]: string } {
    return {
      accountName: 'AccountName',
      accountType: 'AccountType',
      aiProId: 'AiProId',
      customParam: 'CustomParam',
      expireTime: 'ExpireTime',
      quickBIUserId: 'QuickBIUserId',
      systemUid: 'SystemUid',
      ticketNum: 'TicketNum',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountName: 'string',
      accountType: 'number',
      aiProId: 'string',
      customParam: 'string',
      expireTime: 'number',
      quickBIUserId: 'string',
      systemUid: 'string',
      ticketNum: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

