// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateUserClawRequest extends $dara.Model {
  /**
   * @remarks
   * The API key for the model service. Optional. If this parameter is empty, the server default value is used. If the default value is also empty, a PARAM_ERROR error is returned. The API key is encrypted before storage.
   * 
   * @example
   * sk-demo****
   */
  apiKey?: string;
  /**
   * @remarks
   * The name of the model. Optional. If this parameter is empty, the server default model is used. If the default model is also empty, a PARAM_ERROR error is returned.
   * 
   * @example
   * qwen-plus
   */
  model?: string;
  /**
   * @remarks
   * The source CIDR block for the security group whitelist, which allows source IP addresses to access the instance. Optional. Default value: an empty string.
   * 
   * @example
   * 1.2.XX.XX
   */
  whiteIp?: string;
  static names(): { [key: string]: string } {
    return {
      apiKey: 'ApiKey',
      model: 'Model',
      whiteIp: 'WhiteIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiKey: 'string',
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

