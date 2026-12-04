// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListImGroupConversationMessagesRequest extends $dara.Model {
  /**
   * @remarks
   * 应用代理用户调用时使用的应用令牌。使用签发给当前应用的令牌，并按应用配置提供对应的代理用户标识。示例已脱敏。
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * 已绑定 IM 群的 Winnexo 会话 ID，长度为 1–128 个字符，不含空白。
   * 
   * This parameter is required.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  conversationId?: string;
  /**
   * @remarks
   * 将同一会话上一页返回的 nextCursor 原样传入，以读取更早一页。只传 cursor 时每页最多返回 50 个时间线条目。
   * 
   * @example
   * eyJ2IjoxLCJzZXEiOjEwMH0
   */
  cursor?: string;
  /**
   * @remarks
   * 每页时间线条目数，范围为 1–100。一组问答计为一个条目。只传 limit 时从最新一页开始读取。
   * 
   * @example
   * 50
   */
  limit?: number;
  /**
   * @remarks
   * 应用配置为来源用户标识时，填写该租户内被代理用户的唯一编码。与 opsUserId 二选一。
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * 应用配置为 Winnexo 用户 ID 时填写被代理用户的十进制 ID。与 opsUserCode 二选一。
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * 目标业务租户 ID。省略时由当前调用身份解析。
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      conversationId: 'conversationId',
      cursor: 'cursor',
      limit: 'limit',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      conversationId: 'string',
      cursor: 'string',
      limit: 'number',
      opsUserCode: 'string',
      opsUserId: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

