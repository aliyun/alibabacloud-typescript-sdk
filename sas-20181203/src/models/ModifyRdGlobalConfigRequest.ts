// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyRdGlobalConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The code of the global configuration item. Valid values:
   * - **PropertyScheduleConfig**: the scheduled collection configuration for Asset Fingerprints.
   * - **AssetRefreshConfig**: the custom cycle configuration for asset refresh.
   * - **SuspiciousOverallConfig**: the proactive defense switch configuration.
   * - **CommonOverallConfig**: the general global switch configuration.
   * - **ClientConfSetup**: the client resource configuration.
   * - **ServiceTrailStatus**: the switch for ActionTrail data delivery (service trail).
   * - **PostPaidAutoBindConfig**: the automatic binding edition for pay-as-you-go servers.
   * This parameter is required. If it is empty, an invalid parameter error is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * ServiceTrailStatus
   */
  code?: string;
  /**
   * @remarks
   * The value of the configuration item. The format varies based on the Code parameter:
   * - **PropertyScheduleConfig** and **AssetRefreshConfig**: a JSON array string.
   * - **SuspiciousOverallConfig** and **CommonOverallConfig**: a JSON object string that contains Type, Config, and NoTargetAsOn.
   * - **ClientConfSetup**: a JSON object string that contains StrategyTag, StrategyConfig, and StrategyTagValue.
   * - **ServiceTrailStatus**: a JSON object string that contains Config. Valid values for Config: on and off.
   * - **PostPaidAutoBindConfig**: an integer string.
   * This parameter is required. If it is empty, an invalid parameter error is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * {"Config":"on"}
   */
  config?: string;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 39.161.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The code of the child configuration item. This parameter is optional. It is used together with the Code parameter to locate a global configuration record. The valid values are defined by convention of the invoker.
   * 
   * @example
   * sub-config-demo
   */
  subCode?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      config: 'Config',
      sourceIp: 'SourceIp',
      subCode: 'SubCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      config: 'string',
      sourceIp: 'string',
      subCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

