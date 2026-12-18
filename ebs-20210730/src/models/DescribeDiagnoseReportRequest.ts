// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDiagnoseReportRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to identify the request.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-42665544****
   */
  clientToken?: string;
  /**
   * @remarks
   * The diagnosis type. Valid values:
   * 
   * - Performance: performance diagnostics.
   * 
   * @example
   * Performance
   */
  diagnoseType?: string;
  /**
   * @remarks
   * The end time of the resource diagnosis. Specify the time in the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time must be in UTC.
   * [ISO 8601](https://help.aliyun.com/document_detail/25696.html)
   * 
   * @example
   * 2024-08-26T02:06:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * The maximum number of entries to return per page when paging in a paged query. Valid values: 1 to 30.
   * 
   * Default value: 10.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The token that specifies the starting position for the query. If you leave this parameter empty, the query starts from the beginning.
   * 
   * @example
   * adf8a2534f1c0a23e0b5e8707e68181f
   */
  nextToken?: string;
  /**
   * @remarks
   * The region ID. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/354276.html) operation to query the list of regions supported by EBS Lens.
   * 
   * @example
   * cn-zhangjiakou
   */
  regionId?: string;
  /**
   * @remarks
   * The diagnostic report IDs.
   * 
   * @example
   * report-asb1s8***
   */
  reportIds?: string[];
  /**
   * @remarks
   * The resource IDs.
   * 
   * @example
   * d-asb1s8***
   */
  resourceIds?: string[];
  /**
   * @remarks
   * The start time of the resource diagnosis. Specify the time in the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time must be in UTC.
   * [ISO 8601](https://help.aliyun.com/document_detail/25696.html)
   * 
   * @example
   * 2024-08-26T01:00:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * The status of the diagnostic report. Valid values:
   * - Running
   * - Success
   * - TimeOut
   * - Fail
   * 
   * @example
   * Running
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      diagnoseType: 'DiagnoseType',
      endTime: 'EndTime',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      regionId: 'RegionId',
      reportIds: 'ReportIds',
      resourceIds: 'ResourceIds',
      startTime: 'StartTime',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      diagnoseType: 'string',
      endTime: 'string',
      maxResults: 'number',
      nextToken: 'string',
      regionId: 'string',
      reportIds: { 'type': 'array', 'itemType': 'string' },
      resourceIds: { 'type': 'array', 'itemType': 'string' },
      startTime: 'string',
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.reportIds)) {
      $dara.Model.validateArray(this.reportIds);
    }
    if(Array.isArray(this.resourceIds)) {
      $dara.Model.validateArray(this.resourceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

