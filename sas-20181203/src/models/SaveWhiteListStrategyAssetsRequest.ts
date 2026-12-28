// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SaveWhiteListStrategyAssetsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The operations. This parameter is in JSON format. Pay attention to the case sensitivity when you specify this parameter. This parameter includes the following fields:
   * 
   * - **status**: the operation. Valid values:
   *   - **0**: delete
   *   - **1**: add
   * - **target**: the UUID of the asset. For more information about the valid values of this field, see the description.
   * 
   * > You can call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to obtain the value of the **target** field.
   * 
   * This parameter is required.
   * 
   * @example
   * [{"status":0,"target":"c98dcd24-fa57-4759-b5ec-f8a4ffeed****"}]
   */
  operations?: string;
  /**
   * @remarks
   * The type of the policy. Valid values:
   * - **1**: learning policy
   * - **2**: application policy
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  relationType?: number;
  /**
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source IP address of the request. You do not need to specify this parameter. The system automatically obtains the value.
   * 
   * @example
   * 115.193.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The ID of the policy.
   * > You can call the [DescribeWhiteListStrategyList](~~DescribeWhiteListStrategyList~~) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 2730
   */
  strategyId?: number;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      operations: 'Operations',
      relationType: 'RelationType',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      strategyId: 'StrategyId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      operations: 'string',
      relationType: 'number',
      resourceDirectoryAccountId: 'number',
      sourceIp: 'string',
      strategyId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

