// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateWhiteListStrategyStatusRequest extends $dara.Model {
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
   * The source IP address of the request. You do not need to specify this parameter. The system automatically retrieves the value.
   * 
   * @example
   * 219.143.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The status of the policy. Valid values:
   * - **0**: deleted
   * - **1**: learning
   * - **2**: paused
   * - **3**: learning completed
   * - **4**: effective
   * 
   * > - You can change the status from **Learning** only to **Paused**.
   * > - You can change the status from **Paused** only to **Learning**.
   * > - You can change the status from **Learning completed** only to **Effective**.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The policy ID.
   * > You can call the [DescribeWhiteListStrategyList](~~DescribeWhiteListStrategyList~~) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 8516
   */
  strategyIds?: string;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      sourceIp: 'SourceIp',
      status: 'Status',
      strategyIds: 'StrategyIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      sourceIp: 'string',
      status: 'number',
      strategyIds: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

