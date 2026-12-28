// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeWhiteListEffectiveAssetsRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the page to return. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * Specifies whether to return the number of unusual behaviors related to **abnormal startup of untrusted programs** on the assets. Valid values:
   * - **0**: No
   * - **1**: Yes
   * 
   * @example
   * 0
   */
  needStatistics?: number;
  /**
   * @remarks
   * The maximum number of entries to return on each page in a paging query. Maximum value: **1000**. Default value: 20. If you do not specify this parameter, 20 entries are returned by default.
   * > Specify a value for this parameter.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The search condition for assets. You can enter an IP address, public IP address, private IP address, or asset name for fuzzy match.
   * 
   * @example
   * 222.185.XX.XX
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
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
   * 27.212.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The ID of the policy.
   * > You can call the [DescribeWhiteListStrategyList](~~DescribeWhiteListStrategyList~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 8437592
   */
  strategyId?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      lang: 'Lang',
      needStatistics: 'NeedStatistics',
      pageSize: 'PageSize',
      remark: 'Remark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      strategyId: 'StrategyId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      lang: 'string',
      needStatistics: 'number',
      pageSize: 'number',
      remark: 'string',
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

