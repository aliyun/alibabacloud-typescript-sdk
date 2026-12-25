// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListVulAutoRepairConfigResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of configurations for automatically fixable vulnerabilities on the current page.
   * 
   * @example
   * 10
   */
  count?: number;
  /**
   * @remarks
   * The current page number during paging in a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The number of configurations for automatically fixable vulnerabilities to return on each page during paging in a paged query. Default value: **10**, which indicates that 10 configurations for automatically fixable vulnerabilities are displayed on each page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of configurations for automatically fixable vulnerabilities.
   * 
   * @example
   * 11
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListVulAutoRepairConfigResponseBodyVulAutoRepairConfigList extends $dara.Model {
  /**
   * @remarks
   * The alias of the vulnerability.
   * 
   * @example
   * RHSA-2022:0274-Important: polkit pkexec Local Privilege Escalation Vulnerability(CVE-2021-4034)
   */
  aliasName?: string;
  /**
   * @remarks
   * The ID of the configuration for the automatically fixable vulnerability.
   * 
   * @example
   * 37338
   */
  id?: number;
  /**
   * @remarks
   * The name of the vulnerability.
   * 
   * @example
   * anolisos:8.4:ANSA-2022:0001
   */
  name?: string;
  /**
   * @remarks
   * The reason why the vulnerability can be automatically fixed.
   * 
   * @example
   * The vulnerability fix is risk-free and can be configured to automate the fix.
   */
  reason?: string;
  /**
   * @remarks
   * The vulnerability type. Valid values:
   * - **cve**: Linux vulnerability.
   * - **sys**: Windows vulnerability.
   * 
   * @example
   * cve
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      aliasName: 'AliasName',
      id: 'Id',
      name: 'Name',
      reason: 'Reason',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliasName: 'string',
      id: 'number',
      name: 'string',
      reason: 'string',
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

export class ListVulAutoRepairConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code. A value of **200** indicates success, and other values indicate failure. You can use this field to identify the cause of the failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: ListVulAutoRepairConfigResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 3B3F3A90-46A5-4023-A2D8-D68B14262F96
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * 
   * - **true**: The request is successful.
   * - **false**: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The list of configurations for automatically fixable vulnerabilities.
   */
  vulAutoRepairConfigList?: ListVulAutoRepairConfigResponseBodyVulAutoRepairConfigList[];
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
      success: 'Success',
      vulAutoRepairConfigList: 'VulAutoRepairConfigList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      httpStatusCode: 'number',
      message: 'string',
      pageInfo: ListVulAutoRepairConfigResponseBodyPageInfo,
      requestId: 'string',
      success: 'boolean',
      vulAutoRepairConfigList: { 'type': 'array', 'itemType': ListVulAutoRepairConfigResponseBodyVulAutoRepairConfigList },
    };
  }

  validate() {
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    if(Array.isArray(this.vulAutoRepairConfigList)) {
      $dara.Model.validateArray(this.vulAutoRepairConfigList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

