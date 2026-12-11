// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAliDingGroupMessagesRequest extends $dara.Model {
  /**
   * @remarks
   * The platform application token issued by the console. If specified, the operation is executed as the user identified by opsUserId or opsUserCode.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The conversation ID. This parameter is typically used for JSSDK.
   * 
   * This parameter is required.
   * 
   * @example
   * cid-example
   */
  chatId?: string;
  /**
   * @remarks
   * The inbound or outbound direction. Valid values:
   * - OutBound: Outbound.
   * - InBound: Inbound.
   * - Both: Both directions.
   * 
   * @example
   * newer
   */
  direction?: string;
  /**
   * @remarks
   * The proxy user identifier value, which corresponds to the identifier configured in the application credentials, such as winnexo_uid, source_uid, or user attribute code. Specify either this parameter or opsUserId. If both are specified, opsUserId takes precedence.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The proxy user identifier value, which corresponds to the identifier configured in the application credentials, such as winnexo_uid, source_uid, or user attribute code. Specify either this parameter or opsUserCode. If both are specified, opsUserId takes precedence.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 50
   */
  pageSize?: number;
  /**
   * @remarks
   * The tenant ID. This is a common parameter. For winnexo-cli, explicitly pass this parameter by using `--tenant-id`.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  /**
   * @remarks
   * The relationship information.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-09-08T09:00:00+08:00
   */
  time?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      chatId: 'chatId',
      direction: 'direction',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      pageSize: 'pageSize',
      tenantId: 'tenantId',
      time: 'time',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      chatId: 'string',
      direction: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      pageSize: 'number',
      tenantId: 'string',
      time: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

