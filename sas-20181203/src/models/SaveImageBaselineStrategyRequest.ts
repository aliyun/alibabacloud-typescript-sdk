// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SaveImageBaselineStrategyRequest extends $dara.Model {
  /**
   * @remarks
   * The list of baseline sub-items.
   * >You can call the [DescribeImageBaselineStrategy](~~DescribeImageBaselineStrategy~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * ak_leak
   */
  baselineItemList?: string;
  /**
   * @remarks
   * The retention period of baseline risks. Unit: days.
   * 
   * @example
   * 90
   */
  imageVulClean?: number;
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
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The data source. If this parameter is left empty, image baseline policies are queried by default. Valid values:
   * - **default**: image
   * - **agentless**: agentless
   * 
   * @example
   * agentless
   */
  source?: string;
  /**
   * @remarks
   * The ID of the baseline check policy.
   * >You can call the [DescribeImageBaselineStrategy](~~DescribeImageBaselineStrategy~~) operation to obtain this parameter.
   * 
   * @example
   * 8639
   */
  strategyId?: number;
  /**
   * @remarks
   * The name of the baseline check policy.
   * 
   * @example
   * default
   */
  strategyName?: string;
  static names(): { [key: string]: string } {
    return {
      baselineItemList: 'BaselineItemList',
      imageVulClean: 'ImageVulClean',
      lang: 'Lang',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      source: 'Source',
      strategyId: 'StrategyId',
      strategyName: 'StrategyName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      baselineItemList: 'string',
      imageVulClean: 'number',
      lang: 'string',
      resourceDirectoryAccountId: 'number',
      source: 'string',
      strategyId: 'number',
      strategyName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

