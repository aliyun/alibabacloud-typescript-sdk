// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRdGlobalConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The code of the global configuration item. Valid values:
   * - **PropertyScheduleConfig**: the scheduled collection configuration for Asset Fingerprints.
   * - **AssetRefreshConfig**: the custom cycle configuration for asset refresh.
   * - **SuspiciousOverallConfig**: the proactive defense switch configuration.
   * - **CommonOverallConfig**: the general global switch configuration.
   * - **ClientConfSetup**: the client resource configuration.
   * - **ServiceTrailStatus**: the ActionTrail data delivery (service trail) switch.
   * - **PostPaidAutoBindConfig**: the automatic edition binding configuration for pay-as-you-go servers.
   * This parameter is required. If this parameter is left empty, an invalid parameter error is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * CommonOverallConfig
   */
  code?: string;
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
   * The code of the child configuration item. This parameter is optional and is used together with Code to locate a global configuration record. The valid values are determined by the convention when you invoke the API.
   * 
   * @example
   * sub-config-demo
   */
  subCode?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      sourceIp: 'SourceIp',
      subCode: 'SubCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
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

