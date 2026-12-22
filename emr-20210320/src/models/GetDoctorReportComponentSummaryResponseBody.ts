// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDoctorReportComponentSummaryResponseBodyData extends $dara.Model {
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
   * The compute health score is 88. The cluster is in a healthy state. Keep it up. 
   * Compute task scan
   * A total of 1,518 compute tasks in the cluster were scanned, including 209 unhealthy tasks, 596 subhealthy tasks, and 713 healthy tasks. 
   * Details:
   *        There are 1,518 Tez tasks with a weighted average score of 88. The memory usage accounts for 100.0% of the overall cluster, and the CPU usage accounts for 100.0% of the overall cluster. Among them, 209 tasks are unhealthy and 596 tasks are subhealthy.
   * You can click \"\"View Details\"\" in the task details list below to view specific issues and solutions. The \"\"Top 20 Low-Score Tasks by Memory Compute Time (GB*Sec)\"\" table is sorted by memory compute time. Since large tasks may have a greater impact on the overall cluster, prioritize them.
   * Low memory utilization
   * The overall memory utilization of the cluster is 47.8%, which is low. Compute resources are wasted. Prioritize optimizing the top tasks with high memory compute time and low memory utilization.
   * Among them, the average memory utilization of Tez jobs is 47.8%
   */
  suggestion?: string;
  /**
   * @remarks
   * The report summary.
   * 
   * @example
   * [Compute Detection] The compute health score is 88. The health status is good. Keep up the good work.
   * Most tasks in the cluster remain healthy.
   * The cluster memory utilization is 47.8%, which is low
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

export class GetDoctorReportComponentSummaryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The report content.
   */
  data?: GetDoctorReportComponentSummaryResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * DD6B1B2A-5837-5237-ABE4-FF0C8944****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetDoctorReportComponentSummaryResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

