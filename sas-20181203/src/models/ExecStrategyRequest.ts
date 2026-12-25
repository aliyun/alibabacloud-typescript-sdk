// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExecStrategyRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the action for this execution. Default value: **exec**. Valid values:
   * 
   * - **exec**: execute
   * - **terminate**: stop
   * 
   * @example
   * terminate
   */
  execAction?: string;
  /**
   * @remarks
   * Specifies the language of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The ID of the baseline check policy.
   * >You can call the [DescribeStrategy](~~DescribeStrategy~~) operation to query the ID.
   * 
   * @example
   * 215421
   */
  strategyId?: number;
  static names(): { [key: string]: string } {
    return {
      execAction: 'ExecAction',
      lang: 'Lang',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      strategyId: 'StrategyId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      execAction: 'string',
      lang: 'string',
      resourceDirectoryAccountId: 'number',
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

