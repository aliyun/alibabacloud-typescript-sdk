// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeProtectionModuleModeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The current protection pattern used by the protection module. The valid values and meanings of this parameter vary based on the **DefenseType** request parameter.
   * 
   * - If **DefenseType** is set to **waf** (the rule protection engine), valid values of **Mode**:
   * 
   *     - **0**: Block Mode.
   *     - **1**: alert mode.
   * 
   * - If **DefenseType** is set to **dld** (the deep learning engine), valid values of **Mode**:
   * 
   *     - **0**: alert mode.
   *     - **1**: Block Mode.
   * 
   * - If **DefenseType** is set to **ac_cc** (HTTP flood protection), valid values of **Mode**:
   * 
   *     - **0**: protection mode.
   *     - **1**: protection-emergency mode.
   * 
   * - If **DefenseType** is set to **antifraud** (data risk control), valid values of **Mode**:
   * 
   *     - **0**: alert mode.
   *     - **1**: Block Mode.
   *     - **2**: strict Block Mode.
   * 
   * - If **DefenseType** is set to **normalized** (proactive defense), valid values of **Mode**:
   * 
   *     - **0**: alert mode.
   *     - **1**: Block Mode.
   * 
   * @example
   * 0
   */
  mode?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * DE14845A-F46F-59BE-B8F7-6ED7A787D213
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      mode: 'Mode',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mode: 'number',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

