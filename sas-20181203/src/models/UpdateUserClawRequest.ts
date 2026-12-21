// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateUserClawRequest extends $dara.Model {
  /**
   * @remarks
   * The new API key for the model service. This parameter is optional. If specified, the API key is updated, encrypted, stored, and pushed to running instances to take effect. If left empty or unspecified, the original value is retained.
   * 
   * @example
   * sk-demo****
   */
  apiKey?: string;
  /**
   * @remarks
   * The unique ID of the SasClaw instance to be updated. The ID is a 32-character hexadecimal UUID without hyphens. This parameter is required. If this parameter is empty, a PARAM_ERROR error is returned. If the instance does not exist or does not belong to the current account, a NOT_FOUND error is returned. If the instance is not in the RUNNING state, an INVALID_STATUS error is returned.
   * 
   * @example
   * b7e2f9a4c1d84e6f9a0b3c5d7e8f1a2b
   */
  clawId?: string;
  /**
   * @remarks
   * The new description or remark for the instance. This parameter is optional. If specified, the description is updated. The default value upon creation is a hyphen (-). If unspecified, the original value is retained.
   * 
   * @example
   * demo-description
   */
  description?: string;
  /**
   * @remarks
   * The new model name. This parameter is optional. If specified, the model name is updated and pushed to running instances along with the API key to take effect. If left empty or unspecified, the original value is retained.
   * 
   * @example
   * qwen-plus
   */
  model?: string;
  /**
   * @remarks
   * The new source CIDR block for the security group whitelist, which is used to allow access to the instance from source IP addresses. This parameter is optional. If specified, the CIDR block is updated and the security group whitelist rules of the instance are synchronized. If unspecified, the original value is retained.
   * 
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

