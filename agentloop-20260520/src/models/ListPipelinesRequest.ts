// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPipelinesRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of pipelines to return in the current request. Default value: 20. Maximum value: 100.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Pass the nextToken value from the previous response to retrieve the next page. Do not specify this parameter for the first request.
   * 
   * @example
   * MTIzNDU2Nzg5MA==
   */
  nextToken?: string;
  /**
   * @remarks
   * The pipeline type used for filtering. Valid values: PROCESSING (data processing) and ORCHESTRATION (orchestration task). Default value: PROCESSING.
   * 
   * @example
   * ORCHESTRATION
   */
  pipelineKind?: string;
  /**
   * @remarks
   * The pipeline name used for filtering. Exact match is supported. If you do not specify this parameter, pipelines are not filtered by name.
   * 
   * @example
   * my-pipeline
   */
  pipelineName?: string;
  /**
   * @remarks
   * The schedule status used for filtering. Valid values: None (no schedule), Active, Paused, and Terminated. If you do not specify this parameter, pipelines are not filtered by schedule status.
   * 
   * @example
   * Active
   */
  scheduleStatus?: string;
  /**
   * @remarks
   * The schedule type used for filtering. Valid values: RunOnce (single execution) and Scheduled (periodic scheduling). If you do not specify this parameter, pipelines are not filtered by schedule type.
   * 
   * @example
   * RunOnce
   */
  scheduleType?: string;
  /**
   * @remarks
   * The name of the output dataset used for exact match filtering. This parameter matches regular sinks, conditional branch sinks, and default sinks. If you do not specify this parameter, pipelines are not filtered by sink name.
   * 
   * @example
   * my-dataset
   */
  sinkName?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      pipelineKind: 'pipelineKind',
      pipelineName: 'pipelineName',
      scheduleStatus: 'scheduleStatus',
      scheduleType: 'scheduleType',
      sinkName: 'sinkName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      pipelineKind: 'string',
      pipelineName: 'string',
      scheduleStatus: 'string',
      scheduleType: 'string',
      sinkName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

