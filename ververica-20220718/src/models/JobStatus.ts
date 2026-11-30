// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { JobFailure } from "./JobFailure";
import { JobStatusRunning } from "./JobStatusRunning";


export class JobStatus extends $dara.Model {
  /**
   * @remarks
   * The current status of the instance. Valid values:
   * - STARTING: Starting.
   * - RUNNING: Running.
   * - CANCELLING: Stopping.
   * - FAILED: Failed.
   * - CANCELLED: Stopped.
   * - FINISHED: Completed.
   * 
   * @example
   * RUNNING
   */
  currentJobStatus?: string;
  /**
   * @remarks
   * The instance failure information. This data structure has a value when the job status is FAILED.
   */
  failure?: JobFailure;
  /**
   * @remarks
   * The health score. The value ranges from 0 to 100 when it is not empty.
   * 
   * @example
   * 100
   */
  healthScore?: number;
  /**
   * @remarks
   * The risk level.
   * 
   * @example
   * RISK_LEVEL_LOW
   */
  riskLevel?: string;
  /**
   * @remarks
   * The instance running information. This data structure has a value when the job status is RUNNING.
   */
  running?: JobStatusRunning;
  static names(): { [key: string]: string } {
    return {
      currentJobStatus: 'currentJobStatus',
      failure: 'failure',
      healthScore: 'healthScore',
      riskLevel: 'riskLevel',
      running: 'running',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentJobStatus: 'string',
      failure: JobFailure,
      healthScore: 'number',
      riskLevel: 'string',
      running: JobStatusRunning,
    };
  }

  validate() {
    if(this.failure && typeof (this.failure as any).validate === 'function') {
      (this.failure as any).validate();
    }
    if(this.running && typeof (this.running as any).validate === 'function') {
      (this.running as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

