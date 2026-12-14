// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertTargetConflictFailure } from "./AlertTargetConflictFailure";


export class AlertTargetConflictDetection extends $dara.Model {
  /**
   * @remarks
   * The time when the detection succeeded or failed, in ISO 8601 format with time zone. This field is empty while the detection is running.
   * 
   * @example
   * 2026-11-17T17:02:07+08:00
   */
  completedAt?: string;
  /**
   * @remarks
   * The opaque identifier of the most recent detection. This is not a credential for querying arbitrary historical tasks.
   * 
   * @example
   * det-20261117-0001
   */
  detectionId?: string;
  /**
   * @remarks
   * The number of evaluations. The same identity can be evaluated multiple times, so this value does not equal the final number of deduplicated objects.
   * 
   * @example
   * 256
   */
  evaluatedCount?: number;
  /**
   * @remarks
   * The sanitized failure description. When a failure occurs, a security code and a general description are returned. This does not include SQL statements, raw configurations, credentials, or parsed causes. This field can be empty for other states.
   * 
   * **if can be null:**
   * true
   */
  failure?: AlertTargetConflictFailure;
  /**
   * @remarks
   * The detection phase. Valid values:
   * - READ_AND_COMPARE: Read and compare.
   * - FINALIZE: Freeze results and summarize.
   * - PUBLISH: Atomic publishing.
   * This field can be empty when the detection is queued.
   * 
   * @example
   * PUBLISH
   */
  phase?: string;
  /**
   * @remarks
   * The progress count of processed source rows. This is not the total number of independent objects and cannot be used to calculate an exact percentage.
   * 
   * @example
   * 128
   */
  processedRows?: number;
  /**
   * @remarks
   * The time when the detection was persistently accepted, in ISO 8601 format with time zone. This does not indicate that reading has started.
   * 
   * @example
   * 2026-11-17T17:00:02+08:00
   */
  queuedAt?: string;
  /**
   * @remarks
   * The time when reading was completed, in ISO 8601 format with time zone. This field is empty if reading is not completed.
   * 
   * @example
   * 2026-11-17T17:02:07+08:00
   */
  readCompletedAt?: string;
  /**
   * @remarks
   * The time when reading started, in ISO 8601 format with time zone. This is not the account-wide consistency snapshot time.
   * 
   * @example
   * 2026-11-17T17:00:02+08:00
   */
  readStartedAt?: string;
  /**
   * @remarks
   * The time when the detection started, in ISO 8601 format with time zone. This field is empty if the detection has not started.
   * 
   * @example
   * 2026-11-17T17:00:02+08:00
   */
  startedAt?: string;
  /**
   * @remarks
   * The detection status. Valid values:
   * - QUEUED: Persistently accepted.
   * - RUNNING: Detection in progress.
   * - SUCCESS: Full detection and successful publishing. This does not indicate the absence of conflicts.
   * - FAILED: Detection failed. The previous successful result remains unchanged.
   * 
   * @example
   * SUCCESS
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      completedAt: 'completedAt',
      detectionId: 'detectionId',
      evaluatedCount: 'evaluatedCount',
      failure: 'failure',
      phase: 'phase',
      processedRows: 'processedRows',
      queuedAt: 'queuedAt',
      readCompletedAt: 'readCompletedAt',
      readStartedAt: 'readStartedAt',
      startedAt: 'startedAt',
      state: 'state',
    };
  }

  static types(): { [key: string]: any } {
    return {
      completedAt: 'string',
      detectionId: 'string',
      evaluatedCount: 'number',
      failure: AlertTargetConflictFailure,
      phase: 'string',
      processedRows: 'number',
      queuedAt: 'string',
      readCompletedAt: 'string',
      readStartedAt: 'string',
      startedAt: 'string',
      state: 'string',
    };
  }

  validate() {
    if(this.failure && typeof (this.failure as any).validate === 'function') {
      (this.failure as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

