// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeStrategyTargetRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the baseline check policy to query.
   * 
   * This parameter is required.
   * 
   * @example
   * {"strategyId":8167126}
   */
  config?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder, which is an Alibaba Cloud account.
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: string;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 1.2.X.X
   */
  sourceIp?: string;
  /**
   * @remarks
   * Specifies the query type. Set this parameter to the fixed value hc_strategy to query baseline policies.
   * 
   * This parameter is required.
   * 
   * @example
   * hc_strategy
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'Config',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: 'string',
      resourceDirectoryAccountId: 'string',
      sourceIp: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

