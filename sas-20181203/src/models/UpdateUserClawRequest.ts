// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateUserClawRequest extends $dara.Model {
  /**
   * @example
   * sk-demo****
   */
  apiKey?: string;
  /**
   * @example
   * b7e2f9a4c1d84e6f9a0b3c5d7e8f1a2b
   */
  clawId?: string;
  /**
   * @example
   * demo-description
   */
  description?: string;
  /**
   * @example
   * qwen-plus
   */
  model?: string;
  /**
   * @example
   * 1.2.XX.XX
   */
  whiteIp?: string;
  static names(): { [key: string]: string } {
    return {
      apiKey: 'ApiKey',
      clawId: 'ClawId',
      description: 'Description',
      model: 'Model',
      whiteIp: 'WhiteIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiKey: 'string',
      clawId: 'string',
      description: 'string',
      model: 'string',
      whiteIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

