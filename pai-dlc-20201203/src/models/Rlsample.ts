// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RLSample extends $dara.Model {
  /**
   * @remarks
   * The global step to which the latest matched evaluation reward event belongs when GlobalStep or Task is specified. The value is returned as a decimal string. This field is omitted if the global step is not recorded for the event.
   * 
   * @example
   * 12
   */
  globalStep?: string;
  /**
   * @remarks
   * The detail of the latest event.
   * 
   * @example
   * actor_parameters_updated
   */
  latestDetail?: string;
  /**
   * @remarks
   * The stage of the latest event.
   * 
   * @example
   * TRAIN_UPDATE
   */
  latestStage?: string;
  /**
   * @remarks
   * The latest sample status.
   * 
   * @example
   * COMPLETE
   */
  latestStatus?: string;
  /**
   * @remarks
   * The timestamp of the latest event in milliseconds.
   * 
   * @example
   * 1787293215480
   */
  latestTimestampMs?: number;
  /**
   * @remarks
   * The sample UID.
   * 
   * @example
   * 321fa56f-e1e5-4eb3-8047-db7a230c9a75
   */
  promptUid?: string;
  /**
   * @remarks
   * The trajectory index represented as a numeric string.
   * 
   * @example
   * 2
   */
  sampleIndex?: string;
  /**
   * @remarks
   * Valid values:
   * - trained: Training is completed.
   * - eval: Evaluation trajectory.
   * - discarded: Discarded.
   * - cancelled: Cancelled.
   * An empty string indicates that the terminal state is not yet recorded.
   * 
   * @example
   * trained
   */
  terminalState?: string;
  /**
   * @remarks
   * The number of event records for the trajectory within the query window. When GlobalStep or Task is specified, only matched evaluation reward events are counted.
   * 
   * @example
   * 10
   */
  traceCount?: number;
  static names(): { [key: string]: string } {
    return {
      globalStep: 'GlobalStep',
      latestDetail: 'LatestDetail',
      latestStage: 'LatestStage',
      latestStatus: 'LatestStatus',
      latestTimestampMs: 'LatestTimestampMs',
      promptUid: 'PromptUid',
      sampleIndex: 'SampleIndex',
      terminalState: 'TerminalState',
      traceCount: 'TraceCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      globalStep: 'string',
      latestDetail: 'string',
      latestStage: 'string',
      latestStatus: 'string',
      latestTimestampMs: 'number',
      promptUid: 'string',
      sampleIndex: 'string',
      terminalState: 'string',
      traceCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

