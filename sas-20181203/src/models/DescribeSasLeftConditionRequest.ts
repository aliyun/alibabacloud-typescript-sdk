// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSasLeftConditionRequest extends $dara.Model {
  /**
   * @remarks
   * The filter condition type. Valid values:
   * - **region**: Region.
   * - **assetType**: Asset type.
   * - **tag**: Asset tag.
   * - **clientStatus**: Agent status.
   * - **os**: Operating system.
   * - **safeStatus**: Security risk status (baseline check, vulnerability, and security alert).
   * - **groupId**: Asset group.
   * - **status**: ECS instance running status.
   * 
   * This parameter is required.
   * 
   * @example
   * region
   */
  conditionType?: string;
  /**
   * @remarks
   * The additional filter conditions. The value is a JSON-formatted string. Supported keys:
   * - **assetType**: The asset type code.
   * - **tag**: The asset tag ID.
   * - **safeStatus**: The security risk type. Valid values: healthCheck (baseline check), vul (vulnerability), and suspicious (security alert).
   * - **region**: The region ID.
   * - **clientStatus**: The agent status.
   * - **groupId**: The asset group ID.
   * - **os**: The operating system.
   * - **remark**: The asset remark.
   * - **status**: The ECS instance status.
   * - **importentAssetName**: The asset importance.
   * The assetType, tag, region, clientStatus, groupId, and os parameters support multiple values, which are separated by commas (,).
   * 
   * @example
   * {"region":"cn-hangzhou"}
   */
  filterConditions?: string;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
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
   * The source IP address of the request. You do not need to specify this parameter. The system automatically obtains the value.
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

