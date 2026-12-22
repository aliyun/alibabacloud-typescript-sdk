// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDoctorReportsResponseBodyDataSummaryReport extends $dara.Model {
  /**
   * @remarks
   * The score.
   * 
   * @example
   * 88
   */
  score?: number;
  /**
   * @remarks
   * The optimization suggestions.
   * 
   * @example
   * <h3> The compute health score is 88. The cluster is in a healthy state. Keep it up. </h3><ul><li><strong>Compute task scan</strong><ul><li>A total of 1,518 compute tasks in the cluster were scanned, including <span style=\"\"color: #D93026; \"\">209 tasks in an unhealthy state</span>, <span style=\"\"color: #F1A600; \"\">596 tasks in a sub-healthy state</span>, and <span style=\"\"color: #1E8E3E; \"\">713 tasks in a healthy state</span>. </ul><ul>Details:<li>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;There are 1,518 Tez tasks with a weighted average score of 88. The memory usage accounts for 100.0% of the overall cluster, and the CPU usage accounts for 100.0% of the overall cluster. Among them, 209 tasks are in an unhealthy state and 596 tasks are in a sub-healthy state.</li></ul><ul>You can click \"\"View Details\"\" in the task details list below to view specific issues and solutions. The \"\"Top 20 Low-score Tasks by Memory Compute Time (GB*Sec)\"\" table is sorted by memory compute time. Because large tasks may have a greater impact on the overall cluster, prioritize them.</ul><li><strong><span style=\"\"color: #D93026; \"\">Low memory utilization</span></strong><ul><li>The overall memory utilization of the cluster is 47.8%, which is relatively low. This indicates a waste of compute resources. Prioritize optimizing the top tasks that have large memory compute time and low memory utilization.</ul><ul><li>Among them, the average memory utilization of Tez jobs is 47.8%. </ul></ul>
   */
  suggestion?: string;
  /**
   * @remarks
   * The summary of the report.
   * 
   * @example
   * <h4> [Compute Detection] The compute health score is 88, which indicates good health. Keep up the good work. </h4><p style=\"\"text-indent:2em\"\">Most tasks in the cluster remain in a healthy state. </p><p style=\"\"text-indent:2em\"\">The memory utilization of the cluster is 47.8%, which is relatively low. </p>
   */
  summary?: string;
  static names(): { [key: string]: string } {
    return {
      score: 'Score',
      suggestion: 'Suggestion',
      summary: 'Summary',
    };
  }

  static types(): { [key: string]: any } {
    return {
      score: 'number',
      suggestion: 'string',
      summary: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDoctorReportsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of component types.
   * 
   * @example
   * ["compute"]
   */
  componentTypes?: string[];
  /**
   * @remarks
   * The date of the report. The format is YYYY-MM-DD.
   * 
   * @example
   * 2023-06-29
   */
  dateTime?: string;
  /**
   * @remarks
   * The summary of the report.
   */
  summaryReport?: ListDoctorReportsResponseBodyDataSummaryReport;
  static names(): { [key: string]: string } {
    return {
      componentTypes: 'ComponentTypes',
      dateTime: 'DateTime',
      summaryReport: 'SummaryReport',
    };
  }

  static types(): { [key: string]: any } {
    return {
      componentTypes: { 'type': 'array', 'itemType': 'string' },
      dateTime: 'string',
      summaryReport: ListDoctorReportsResponseBodyDataSummaryReport,
    };
  }

  validate() {
    if(Array.isArray(this.componentTypes)) {
      $dara.Model.validateArray(this.componentTypes);
    }
    if(this.summaryReport && typeof (this.summaryReport as any).validate === 'function') {
      (this.summaryReport as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDoctorReportsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of reports.
   */
  data?: ListDoctorReportsResponseBodyData[];
  /**
   * @remarks
   * The maximum number of records returned in the current request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token that indicates the position of the returned data.
   * 
   * @example
   * DD6B1B2A-5837-5237-ABE4-FF0C89568980
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * DD6B1B2A-5837-5237-ABE4-FF0C8944****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of records that meet the request conditions.
   * 
   * @example
   * 200
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListDoctorReportsResponseBodyData },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

