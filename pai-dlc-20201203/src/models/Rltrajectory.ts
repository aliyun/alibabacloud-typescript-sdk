// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RLTrajectory extends $dara.Model {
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
   * The trajectory index.
   * 
   * @example
   * 2
   */
  sampleIndex?: string;
  /**
   * @remarks
   * A value of trained indicates that training is complete, eval indicates an evaluation trajectory, discarded indicates a discarded trajectory, and cancelled indicates a canceled trajectory. An empty string indicates that the terminal state is not yet recorded.
   * 
   * @example
   * trained
   */
  terminalState?: string;
  /**
   * @remarks
   * The number of trace lines.
   * 
   * @example
   * 10
   */
  traceCount?: number;
  static names(): { [key: string]: string } {
    return {
      latestTimestampMs: 'LatestTimestampMs',
      sampleIndex: 'SampleIndex',
      terminalState: 'TerminalState',
      traceCount: 'TraceCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      latestTimestampMs: 'number',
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

