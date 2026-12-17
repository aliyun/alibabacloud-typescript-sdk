// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSasLeftConditionRequest extends $dara.Model {
  /**
   * @remarks
   * The filter condition type. Valid values:
   * - **region**: region
   * - **assetType**: asset type
   * - **tag**: asset tag
   * - **clientStatus**: client status
   * - **os**: operating system
   * - **safeStatus**: security risk status (baseline check, vulnerability, and security alert)
   * - **groupId**: asset group
   * - **status**: ECS instance running status
   * 
   * This parameter is required.
   * 
   * @example
   * region
   */
  conditionType?: string;
  /**
   * @remarks
   * The additional filter conditions. The value is a JSON string. Supported keys:
   * - **assetType**: the asset type code.
   * - **tag**: the asset tag ID.
   * - **safeStatus**: the security risk type. Valid values: healthCheck (baseline check), vul (vulnerability), and suspicious (security alert).
   * - **region**: the region ID.
   * - **clientStatus**: the client status.
   * - **groupId**: the asset group ID.
   * - **os**: the operating system.
   * - **remark**: the asset remark.
   * - **status**: the ECS instance status.
   * - **importentAssetName**: the asset importance.
   * The assetType, tag, region, clientStatus, groupId, and os keys support multiple values separated by commas (,).
   * 
   * @example
   * {"region":"cn-hangzhou"}
   */
  filterConditions?: string;
  /**
   * @remarks
   * The language type of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The source IP address of the request. You do not need to specify this parameter because the system automatically obtains it.
   * 
   * @example
   * 1.2.XXX.XXX
   */
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      conditionType: 'ConditionType',
      filterConditions: 'FilterConditions',
      lang: 'Lang',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conditionType: 'string',
      filterConditions: 'string',
      lang: 'string',
      sourceIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

