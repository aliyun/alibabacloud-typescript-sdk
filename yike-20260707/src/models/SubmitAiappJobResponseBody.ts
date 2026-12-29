// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitAIAppJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the history is pending write-back.
   * 
   * @example
   * true
   */
  historyPending?: boolean;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * 68ca759e798b40b4903b255*******
   */
  jobId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * ******11-DB8D-4A9A-875B-275798******
   */
  requestId?: string;
  /**
   * @remarks
   * The node run record identifier.
   * 
   * @example
   * job-example
   */
  runId?: string;
  static names(): { [key: string]: string } {
    return {
      historyPending: 'HistoryPending',
      jobId: 'JobId',
      requestId: 'RequestId',
      runId: 'RunId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      historyPending: 'boolean',
      jobId: 'string',
      requestId: 'string',
      runId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

