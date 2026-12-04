// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAgentRequest extends $dara.Model {
  /**
   * @remarks
   * 数字员工 ID，使用十进制字符串
   * 
   * This parameter is required.
   * 
   * @example
   * 123456
   */
  agentId?: string;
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
   * 租户ID，公共参数，缺省时使用调用方默认租户
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'agentId',
      appToken: 'appToken',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      appToken: 'string',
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

