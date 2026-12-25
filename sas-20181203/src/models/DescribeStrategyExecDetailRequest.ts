// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeStrategyExecDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The number of the page to return. Default value: **1**, which indicates that the first page is returned.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies the number of baseline check results to return on each page when you configure the Settings for a paged query. Default value: **10**, which indicates that 10 baseline check results are returned on each page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 1.2.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The ID of the baseline check policy.
   * > Call the [DescribeStrategy](~~DescribeStrategy~~) operation to query this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 8437592
   */
  strategyId?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      strategyId: 'StrategyId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      pageSize: 'number',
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

