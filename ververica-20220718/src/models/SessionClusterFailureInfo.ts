// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SessionClusterFailureInfo extends $dara.Model {
  /**
   * @remarks
   * The failure time.
   * 
   * @example
   * 1660120062
   */
  failedAt?: number;
  /**
   * @remarks
   * The failure message.
   * 
   * @example
   * Session集群启动失败。
   */
  message?: string;
  /**
   * @remarks
   * The failure cause.
   * 
   * @example
   * KubernetesDeploymentNotProgressing
   */
  reason?: string;
  static names(): { [key: string]: string } {
    return {
      failedAt: 'failedAt',
      message: 'message',
      reason: 'reason',
    };
  }

  static types(): { [key: string]: any } {
    return {
      failedAt: 'number',
      message: 'string',
      reason: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

