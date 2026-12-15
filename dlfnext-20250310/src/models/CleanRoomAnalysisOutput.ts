// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CleanRoomOutputDestination } from "./CleanRoomOutputDestination";


export class CleanRoomAnalysisOutput extends $dara.Model {
  /**
   * @remarks
   * The maximum number of rows allowed for output in a single run. The value must be a positive integer ranging from 1 to 2147483646.
   * 
   * @example
   * 10000
   */
  maxRows?: number;
  /**
   * @remarks
   * The name of the logical output table, which must match the regular expression [a-z][a-z0-9_]{0,127}. At runtime, a runId suffix is appended, and the data is written directly to the destination Paimon database configured by the workspace creator.
   * 
   * @example
   * overlap_summary
   */
  name?: string;
  /**
   * @remarks
   * The destination output database information frozen when the analysis version is submitted. This information is derived from the outputDestination configuration of the workspace creator and does not need to be specified when submitting an analysis request.
   */
  outputDestination?: CleanRoomOutputDestination;
  static names(): { [key: string]: string } {
    return {
      maxRows: 'maxRows',
      name: 'name',
      outputDestination: 'outputDestination',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxRows: 'number',
      name: 'string',
      outputDestination: CleanRoomOutputDestination,
    };
  }

  validate() {
    if(this.outputDestination && typeof (this.outputDestination as any).validate === 'function') {
      (this.outputDestination as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

