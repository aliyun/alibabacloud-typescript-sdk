// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAgentSessionRequest extends $dara.Model {
  /**
   * @remarks
   * CodeAgent 应用标识；不传时默认为 winexo
   * 
   * @example
   * winexo
   */
  appId?: string;
  /**
   * @remarks
   * 平台应用 Token（控制台签发）。传入后将以 opsUserId 或 opsUserCode 指定的用户身份执行
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * CodeAgent 运行环境标识；不传时由后端读取 CodeAgent 默认环境
   * 
   * @example
   * prod
   */
  env?: string;
  /**
   * @remarks
   * 代理用户标识值，与应用凭证配置的标识对应（winnexo_uid、source_uid 或用户属性编码）；与 opsUserId 任选其一传递，同时传递时以 opsUserId 为准
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * 代理用户标识值，与应用凭证配置的标识对应（winnexo_uid、source_uid 或用户属性编码）；与 opsUserCode 任选其一传递，同时传递时以 opsUserId 为准
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * 要删除沙箱资源的 CodeAgent Session ID
   * 
   * This parameter is required.
   * 
   * @example
   * exampleSessionId
   */
  sessionId?: string;
  /**
   * @remarks
   * 租户ID，公共参数，缺省时使用调用方默认租户；后端固定使用鉴权身份中的租户，调用方不能跨租户删除
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appId: 'appId',
      appToken: 'appToken',
      env: 'env',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      sessionId: 'sessionId',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appId: 'string',
      appToken: 'string',
      env: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      sessionId: 'string',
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

