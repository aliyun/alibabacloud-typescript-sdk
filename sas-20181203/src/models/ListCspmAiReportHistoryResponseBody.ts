// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCspmAiReportHistoryResponseBodyListCheckScope extends $dara.Model {
  /**
   * @remarks
   * The secondary category of the check scope: the list of standard IDs. These values are obtained from the standard IDs returned by ListCheckStandard and represent a snapshot of the check scope when the report was submitted.
   */
  standardIds?: number[];
  /**
   * @remarks
   * The primary category of the check scope, which is the check item standard type. This value is obtained from the standard Type returned by ListCheckStandard and is driven by configuration. Valid values in the code: AISPM (AI security posture), IDENTITY_PERMISSION (identity and permissions), RISK (risk), and COMPLIANCE (compliance).
   * 
   * @example
   * IDENTITY_PERMISSION
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      standardIds: 'StandardIds',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      standardIds: { 'type': 'array', 'itemType': 'number' },
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.standardIds)) {
      $dara.Model.validateArray(this.standardIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCspmAiReportHistoryResponseBodyList extends $dara.Model {
  /**
   * @remarks
   * The check scope.
   */
  checkScope?: ListCspmAiReportHistoryResponseBodyListCheckScope[];
  /**
   * @remarks
   * The download URL.
   * 
   * @example
   * https://example-bucket.oss-cn-hangzhou.aliyuncs.com/cspm-report/example.pdf
   */
  downloadUrl?: string;
  /**
   * @remarks
   * The end time of the report data, in milliseconds.
   * 
   * @example
   * 1779178400000
   */
  endTime?: number;
  /**
   * @remarks
   * The reason for the failure.
   * 
   * @example
   * GenerateEmail timeout
   */
  failReason?: string;
  /**
   * @remarks
   * The generation mode.
   * 
   * @example
   * HISTORY_DATA
   */
  mode?: string;
  /**
   * @remarks
   * The ID of the report.
   * 
   * @example
   * e25d171bf21a487b819a96d607641e36
   */
  reportId?: string;
  /**
   * @remarks
   * The name of the report.
   * 
   * @example
   * CSPM AI-generated report
   */
  reportName?: string;
  /**
   * @remarks
   * The start time of the report data, in milliseconds.
   * 
   * @example
   * 1778573600000
   */
  startTime?: number;
  /**
   * @remarks
   * The status of the report.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @remarks
   * The task type. Valid values:
   * - **1**: Manual, initiated by an API operation.
   * - **2**: Automatic, triggered by a scheduled task.
   * If the historical data is empty, 1 is returned.
   * 
   * @example
   * 1
   */
  taskType?: number;
  /**
   * @remarks
   * The list of cloud providers covered by the report. This is a snapshot of the provider filter when the report was submitted. Valid values are the same as those of the Vendor request parameter, such as ALIYUN, AWS, and AZURE.
   */
  vendors?: string[];
  static names(): { [key: string]: string } {
    return {
      checkScope: 'CheckScope',
      downloadUrl: 'DownloadUrl',
      endTime: 'EndTime',
      failReason: 'FailReason',
      mode: 'Mode',
      reportId: 'ReportId',
      reportName: 'ReportName',
      startTime: 'StartTime',
      status: 'Status',
      taskType: 'TaskType',
      vendors: 'Vendors',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkScope: { 'type': 'array', 'itemType': ListCspmAiReportHistoryResponseBodyListCheckScope },
      downloadUrl: 'string',
      endTime: 'number',
      failReason: 'string',
      mode: 'string',
      reportId: 'string',
      reportName: 'string',
      startTime: 'number',
      status: 'string',
      taskType: 'number',
      vendors: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.checkScope)) {
      $dara.Model.validateArray(this.checkScope);
    }
    if(Array.isArray(this.vendors)) {
      $dara.Model.validateArray(this.vendors);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCspmAiReportHistoryResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The actual number of entries returned on the current page.
   * 
   * @example
   * 10
   */
  count?: number;
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The number of entries displayed per page. This value is the effective value of the PageSize parameter in the echo request.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of reports that meet the filter conditions.
   * 
   * @example
   * 30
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

export class ListCspmAiReportHistoryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of historical task records for AI-generated reports.
   */
  list?: ListCspmAiReportHistoryResponseBodyList[];
  /**
   * @remarks
   * The maximum number of entries per page for token-based pagination. This is a reserved field. The current implementation does not return this field, and it is always empty.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for fetching the next page. This is a reserved field. The current implementation does not return this field, and it is always empty. Use PageInfo for pagination.
   * 
   * @example
   * demo-next-token
   */
  nextToken?: string;
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: ListCspmAiReportHistoryResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * E67A3BDF-934E-17FA-81EB-4A562465714B
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      list: 'List',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      list: { 'type': 'array', 'itemType': ListCspmAiReportHistoryResponseBodyList },
      maxResults: 'number',
      nextToken: 'string',
      pageInfo: ListCspmAiReportHistoryResponseBodyPageInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.list)) {
      $dara.Model.validateArray(this.list);
    }
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

