// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeImageListByBuildRiskRequest extends $dara.Model {
  /**
   * @remarks
   * The attribute value of the condition parameter.
   * 
   * @example
   * sas
   */
  criteria?: string;
  /**
   * @remarks
   * The attribute name of the condition parameter. Valid values:
   * - **RepoNamespace**: namespace
   * - **RepoName**: repository name
   * 
   * @example
   * RepoNamespace
   */
  criteriaType?: string;
  /**
   * @remarks
   * The page number Settings for the current page during a paged query with paging. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The language of the request and response. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page during a paged query with paging. Default value: 20. If this parameter is left empty, 20 entries are returned by default.
   * > Specify a value for this parameter.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the resource folder member accounts (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The key of the build risk rule. You can call the [DescribeImageBuildRiskList](~~~~) operation to obtain the risk key.
   * 
   * @example
   * no_user
   */
  riskKey?: string;
  /**
   * @remarks
   * The risk level. Valid values:
   * - **high**: high risk
   * - **medium**: medium risk
   * - **low**: low risk
   * 
   * @example
   * medium
   */
  riskLevel?: string;
  /**
   * @remarks
   * The status of the alert event to query. Valid values:
   * - **0**: unhandled
   * - **1**: ignored
   * - **2**: false positive
   * 
   * @example
   * 1
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      criteria: 'Criteria',
      criteriaType: 'CriteriaType',
      currentPage: 'CurrentPage',
      lang: 'Lang',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      riskKey: 'RiskKey',
      riskLevel: 'RiskLevel',
      status: 'Status',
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
      riskKey: 'string',
      riskLevel: 'string',
      status: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

