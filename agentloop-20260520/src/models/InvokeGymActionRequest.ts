// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InvokeGymActionRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the gym action. Currently, only smoke is supported, which asynchronously triggers a cloud smoke test.
   * 
   * This parameter is required.
   * 
   * @example
   * smoke
   */
  action?: string;
  /**
   * @remarks
   * The extended parameters related to the action. When the action is smoke, sampleInput (a JSON object or string) and force (a Boolean value, default value: false) are supported.
   * 
   * @example
   * {"sampleInput":{"query":"Return a connectivity self-check response"},"force":false}
   */
  params?: { [key: string]: any };
  /**
   * @remarks
   * The optional trigger ID for the action. It must be 1 to 64 characters in length and is deduplicated within 24 hours. If you do not specify this parameter, the server generates a trigger ID.
   * 
   * @example
   * smoke-001
   */
  triggerId?: string;
  /**
   * @remarks
   * The optional idempotency token, which can contain up to 64 ASCII characters.
   * 
   * @example
   * gym-action-001
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      action: 'action',
      params: 'params',
      triggerId: 'triggerId',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: 'string',
      params: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      triggerId: 'string',
      clientToken: 'string',
    };
  }

  validate() {
    if(this.params) {
      $dara.Model.validateMap(this.params);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

