// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RunPipelineRequestOutput extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to write data to the destination dataset. Default value: true.
   * 
   * @example
   * true
   */
  dataset?: boolean;
  /**
   * @remarks
   * Specifies whether to return inline results in the response. Default value: false.
   * 
   * @example
   * false
   */
  inline?: boolean;
  static names(): { [key: string]: string } {
    return {
      dataset: 'dataset',
      inline: 'inline',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataset: 'boolean',
      inline: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RunPipelineRequest extends $dara.Model {
  /**
   * @remarks
   * The start time of the data processing window in UNIX seconds. This parameter is required for SQL pipelines and time window-based WorkItem sources. It can be omitted for checkpoint-based WorkItem sources such as Dataset and Logstore Pull.
   * 
   * @example
   * 1735660800
   */
  fromTime?: number;
  /**
   * @remarks
   * The output control settings. SQL pipelines support overriding these settings. WorkItem pipelines use the saved sink configurations and must keep the default values.
   */
  output?: RunPipelineRequestOutput;
  /**
   * @remarks
   * The end time of the data processing window in UNIX seconds. This parameter must be provided together with fromTime and must be greater than fromTime when a time window is applicable. It can be omitted for checkpoint-based WorkItem sources.
   * 
   * @example
   * 1735747200
   */
  toTime?: number;
  static names(): { [key: string]: string } {
    return {
      fromTime: 'fromTime',
      output: 'output',
      toTime: 'toTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fromTime: 'number',
      output: RunPipelineRequestOutput,
      toTime: 'number',
    };
  }

  validate() {
    if(this.output && typeof (this.output as any).validate === 'function') {
      (this.output as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

