// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RunPipelineRequestBackfill extends $dara.Model {
  /**
   * @remarks
   * The UUID v4 for this confirmation, shared across all windows.
   * 
   * @example
   * e806cf4b-3548-45cc-9404-0f1567aa2147
   */
  backfillId?: string;
  /**
   * @remarks
   * The UUID v4 for single-window submission, which remains unchanged during network retries.
   * 
   * @example
   * 239ec39b-ed3a-42ba-b41a-56034edc82d6
   */
  clientToken?: string;
  /**
   * @remarks
   * The saved pipeline version confirmed by the user.
   * 
   * @example
   * 2
   */
  expectedVersion?: number;
  /**
   * @remarks
   * The business key columns used to match the original table. You must select at least one column. Records are considered identical only if the values of all selected columns are the same.
   */
  keyColumns?: string[];
  /**
   * @remarks
   * The conflict resolution policy for business keys. Valid values:
   * - SkipExisting: Skips existing records.
   * - UpdateExisting: Updates only the changed writable columns when the business key uniquely matches.
   * Both policies insert missing records. Default value: SkipExisting. When overwriting, you must retain at least one updatable non-business key field.
   * 
   * @example
   * SkipExisting
   */
  onConflict?: string;
  static names(): { [key: string]: string } {
    return {
      backfillId: 'backfillId',
      clientToken: 'clientToken',
      expectedVersion: 'expectedVersion',
      keyColumns: 'keyColumns',
      onConflict: 'onConflict',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backfillId: 'string',
      clientToken: 'string',
      expectedVersion: 'number',
      keyColumns: { 'type': 'array', 'itemType': 'string' },
      onConflict: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.keyColumns)) {
      $dara.Model.validateArray(this.keyColumns);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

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
   * The backfill configuration. If provided, you must specify a start time and an end time, with a maximum span of 30 days. If omitted, the standard run semantics apply.
   */
  backfill?: RunPipelineRequestBackfill;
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
      backfill: 'backfill',
      fromTime: 'fromTime',
      output: 'output',
      toTime: 'toTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backfill: RunPipelineRequestBackfill,
      fromTime: 'number',
      output: RunPipelineRequestOutput,
      toTime: 'number',
    };
  }

  validate() {
    if(this.backfill && typeof (this.backfill as any).validate === 'function') {
      (this.backfill as any).validate();
    }
    if(this.output && typeof (this.output as any).validate === 'function') {
      (this.output as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

