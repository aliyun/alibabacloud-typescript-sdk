// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { RLJobAgentServiceEnvVar } from "./RljobAgentServiceEnvVar";


export class RLJobAgentServiceConfig extends $dara.Model {
  /**
   * @remarks
   * 是否为作业开通伴生 AgentService，缺省 false
   * 
   * @example
   * true
   */
  enable?: boolean;
  /**
   * @remarks
   * Name/Value 环境变量列表，不能覆盖平台保留变量。GetRLJob 对 E2B_API_KEY 和平台指定凭据项的 Value 返回 *，其他值保持不变；不保证所有自定义敏感值均会自动脱敏。
   */
  env?: RLJobAgentServiceEnvVar[];
  static names(): { [key: string]: string } {
    return {
      enable: 'Enable',
      env: 'Env',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enable: 'boolean',
      env: { 'type': 'array', 'itemType': RLJobAgentServiceEnvVar },
    };
  }

  validate() {
    if(Array.isArray(this.env)) {
      $dara.Model.validateArray(this.env);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

