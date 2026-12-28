// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateWhiteListStrategyStatusRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the language for the request and response messages. Default value: **zh**. Valid values:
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
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * >You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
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
   * - **0**: Deleted
   * - **1**: Learning
   * - **2**: Paused
   * - **3**: Learning completed
   * - **4**: Effective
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
   * The IDs of the policies.
   * > You can call the [DescribeWhiteListStrategyList](~~DescribeWhiteListStrategyList~~) operation to query the value of this parameter.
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
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      status: 'Status',
      strategyIds: 'StrategyIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      resourceDirectoryAccountId: 'number',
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

