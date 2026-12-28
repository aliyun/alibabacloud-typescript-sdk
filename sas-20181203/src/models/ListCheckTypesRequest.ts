// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCheckTypesRequest extends $dara.Model {
  /**
   * @remarks
   * The number of the page to return. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page in a paged query. Default value: 20. If the PageSize parameter is left empty, 20 entries are returned by default during paging.
   * > Specify a value for this parameter.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The ID of the baseline.
   * 
   * > You can call the [DescribeCheckWarningSummary](https://help.aliyun.com/document_detail/116179.html) operation to obtain the baseline ID.
   * 
   * @example
   * 34
   */
  riskId?: number;
  /**
   * @remarks
   * Specifies whether to query the list of check items. Default value: false. Valid values:
   * 
   * - **false**: no
   * - **true**: yes
   * 
   * @example
   * true
   */
  showChecks?: boolean;
  /**
   * @remarks
   * The source of the data. Valid values:
   * - **default**: server baseline
   * - **agentless**: agentless baseline
   * 
   * @example
   * agentless
   */
  source?: string;
  /**
   * @remarks
   * The UUID of the server.
   * > You can call the [DescribeCloudCenterInstances](~~DescribeCloudCenterInstances~~) operation to obtain the UUID.
   * 
   * @example
   * 293b07cb-db2d-4f39-941f-b2e4abb8****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      lang: 'Lang',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      riskId: 'RiskId',
      showChecks: 'ShowChecks',
      source: 'Source',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      lang: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      riskId: 'number',
      showChecks: 'boolean',
      source: 'string',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

