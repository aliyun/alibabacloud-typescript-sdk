// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetRLFlowAnalysisRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the query window in UTC RFC3339 format. Default value: the current time.
   * 
   * @example
   * 2026-08-07T00:00:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * The start time of the query window in UTC RFC3339 format. Default value: EndTime minus 7 days.
   * 
   * @example
   * 2026-08-04T00:00:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * The trajectory type. The value is case-sensitive. Set to train to select training sampling trajectories, or eval to select evaluation trajectories. If this parameter is omitted or left empty, the evaluation process is analyzed when only evaluation trajectories exist in the window. Otherwise, the training process is analyzed.
   * 
   * @example
   * eval
   */
  trajectoryKind?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      startTime: 'StartTime',
      trajectoryKind: 'TrajectoryKind',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      startTime: 'string',
      trajectoryKind: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

