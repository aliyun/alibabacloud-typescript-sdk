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
   * The conversation ID, which is typically used for JSSDK.
   * 
   * This parameter is required.
   * 
   * @example
   * cid-example
   */
  chatId?: string;
  /**
   * @remarks
   * The traffic direction. Valid values:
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
   * The proxy user code, which is unique within the tenant. This parameter is used only when the application credential is configured as source_uid.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The proxy user ID, which is the WINNEXO platform user ID. This parameter is used only when the application credential is configured as winnexo_uid.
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

