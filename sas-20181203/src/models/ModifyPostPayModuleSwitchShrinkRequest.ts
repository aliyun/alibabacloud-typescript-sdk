// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyPostPayModuleSwitchShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. Different requests must use different tokens. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * 02fb3da4-130e-11e9-8e44-0016e04115b
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to only precheck the request. Valid values: true (only prechecks the request and does not perform the actual operation) and false (performs the actual operation).
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The switch configurations for the EDR module.
   */
  edrModuleSwitchShrink?: string;
  /**
   * @remarks
   * Specifies whether to use the free trial. Default value: false. You cannot modify this parameter.
   * 
   * @example
   * false
   */
  freeTrial?: boolean;
  /**
   * @remarks
   * Specifies whether to automatically bind new assets to host and container protection. Valid values:
   * 
   * - **0**: disabled
   * - **1**: enabled
   * 
   * @example
   * 1
   */
  postPaidHostAutoBind?: number;
  /**
   * @remarks
   * The edition to which new assets are automatically bound for host and container protection. Valid values:
   * - **1**: Free Edition 
   * - **3**: Enterprise Edition
   * - **5**: Premium Edition
   * - **6**: Anti-virus Edition    
   * - **7**: Ultimate Edition
   * 
   * @example
   * 3
   */
  postPaidHostAutoBindVersion?: number;
  /**
   * @remarks
   * The pay-as-you-go instance ID. This parameter is required.
   * 
   * > Invoke the [DescribeVersionConfig](~~DescribeVersionConfig~~) operation to obtain the value of this parameter.
   * 
   * @example
   * postpay-sas-**
   */
  postPayInstanceId?: string;
  /**
   * @remarks
   * The switch status of pay-as-you-go modules. The value is a JSON string. Valid values:
   * - Key:
   *   - **VUL**: vulnerability fixing module
   *   - **CSPM**: cloud security posture management module
   *   - **AGENTLESS**: agentless detection module
   *   - **SERVERLESS**: serverless security module
   *   - **CTDR**: threat analysis and response module
   *   - **POST_HOST**: host and container security module
   *   - **SDK**: malicious file detection SDK module
   *   - **RASP**: application protection module
   *   - **CTDR_STORAGE**: log management module
   *   - **ANTI_RANSOMWARE**: anti-ransomware management
   * - Value: 0 indicates disabled, and 1 indicates enabled.
   * 
   * > The values of modules that are not specified remain unchanged.
   * 
   * <notice>This parameter has the same meaning as the PostPayModuleSwitchObj parameter. If both parameters are specified, the value of PostPayModuleSwitch takes precedence.</notice>
   * 
   * @example
   * {"VUL":1,"CSPM":0}
   */
  postPayModuleSwitch?: string;
  /**
   * @remarks
   * The switches of pay-as-you-go modules.
   * >Notice: This parameter has the same meaning as the PostPayModuleSwitch parameter. If both parameters are specified, the value of PostPayModuleSwitch takes precedence.</notice>
   */
  postPayModuleSwitchObjShrink?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      dryRun: 'DryRun',
      edrModuleSwitchShrink: 'EdrModuleSwitch',
      freeTrial: 'FreeTrial',
      postPaidHostAutoBind: 'PostPaidHostAutoBind',
      postPaidHostAutoBindVersion: 'PostPaidHostAutoBindVersion',
      postPayInstanceId: 'PostPayInstanceId',
      postPayModuleSwitch: 'PostPayModuleSwitch',
      postPayModuleSwitchObjShrink: 'PostPayModuleSwitchObj',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      dryRun: 'boolean',
      edrModuleSwitchShrink: 'string',
      freeTrial: 'boolean',
      postPaidHostAutoBind: 'number',
      postPaidHostAutoBindVersion: 'number',
      postPayInstanceId: 'string',
      postPayModuleSwitch: 'string',
      postPayModuleSwitchObjShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

