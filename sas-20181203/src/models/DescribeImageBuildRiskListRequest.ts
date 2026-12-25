// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeImageBuildRiskListRequest extends $dara.Model {
  /**
   * @remarks
   * The **rule name** or **category name** of the build risk. You can obtain the value by calling the [DescribeImageBuildRiskList](~~~~) operation. This parameter is optional.
   * - If **CriteriaType** is set to **RiskKeyName**, the value is the **rule name** of the build risk.
   * - If **CriteriaType** is set to **RiskClassName**, the value is the **category name** of the build risk.
   * 
   * @example
   * no_user
   */
  criteria?: string;
  /**
   * @remarks
   * The query type of the build risk. Valid values:
   * - **RiskKeyName**: the rule name of the build risk.
   * - **RiskClassName**: the category name of the build risk.
   * 
   * @example
   * RiskKeyName
   */
  criteriaType?: string;
  /**
   * @remarks
   * The page number of the current page in paging. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page in paging. Default value: 20. If this parameter is left empty, 20 entries are returned by default.
   * > Specify a value for PageSize.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The risk level. Valid values:
   * - **high**: High risk.
   * - **medium**: Medium risk.
   * - **low**: Low risk.
   * 
   * @example
   * medium
   */
  riskLevel?: string;
  static names(): { [key: string]: string } {
    return {
      criteria: 'Criteria',
      criteriaType: 'CriteriaType',
      currentPage: 'CurrentPage',
      lang: 'Lang',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      riskLevel: 'RiskLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      criteria: 'string',
      criteriaType: 'string',
      currentPage: 'number',
      lang: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      riskLevel: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

