// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExperimentPlanData extends $dara.Model {
  /**
   * @remarks
   * The experiment-level common configuration. The experiment record returns the configuration snapshot captured when the execution was created.
   * 
   * @example
   * {"evaluation":{"scoringCount":3}}
   */
  config?: { [key: string]: any };
  /**
   * @remarks
   * The creation time. The value is a millisecond timestamp.
   * 
   * @example
   * 1767225600000
   */
  createdAt?: number;
  /**
   * @remarks
   * The ID of the associated dataset.
   * 
   * @example
   * dataset-123456
   */
  datasetId?: string;
  /**
   * @remarks
   * The dataset historical version number.
   * 
   * @example
   * v1
   */
  datasetVersion?: string;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * Customer service Q&A offline evaluation plan
   */
  description?: string;
  /**
   * @remarks
   * The number of experiment executions under the plan.
   * 
   * @example
   * 3
   */
  experimentCount?: number;
  /**
   * @remarks
   * The experiment type. Valid values: offline (offline experiment) and online (online experiment).
   * 
   * @example
   * offline
   */
  experimentType?: string;
  /**
   * @remarks
   * The name of the associated data processing pipeline. This field is empty if no pipeline is associated. After a pipeline is associated, when an experiment execution under this plan completes and writes experiment results to the Logstore, the system filters by the traceId of the current experiment trace and calls PreviewPipeline to write the pipeline-processed trace results together.
   * 
   * @example
   * trace-process-pipeline
   */
  pipelineName?: string;
  /**
   * @remarks
   * The ID of the experiment plan.
   * 
   * @example
   * exp-plan-e95bff54685a4ae29ff3a834c1008a71
   */
  planId?: string;
  /**
   * @remarks
   * The name of the experiment plan.
   * 
   * @example
   * customer-service-eval
   */
  planName?: string;
  /**
   * @remarks
   * The custom query SQL clause in dataset-partial mode.
   * 
   * @example
   * level > 2
   */
  querySql?: string;
  /**
   * @remarks
   * The status. Valid values: pending, running, and stopped.
   * 
   * @example
   * pending
   */
  status?: string;
  /**
   * @remarks
   * The update time. The value is a millisecond timestamp.
   * 
   * @example
   * 1767229200000
   */
  updatedAt?: number;
  static names(): { [key: string]: string } {
    return {
      config: 'config',
      createdAt: 'createdAt',
      datasetId: 'datasetId',
      datasetVersion: 'datasetVersion',
      description: 'description',
      experimentCount: 'experimentCount',
      experimentType: 'experimentType',
      pipelineName: 'pipelineName',
      planId: 'planId',
      planName: 'planName',
      querySql: 'querySql',
      status: 'status',
      updatedAt: 'updatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      createdAt: 'number',
      datasetId: 'string',
      datasetVersion: 'string',
      description: 'string',
      experimentCount: 'number',
      experimentType: 'string',
      pipelineName: 'string',
      planId: 'string',
      planName: 'string',
      querySql: 'string',
      status: 'string',
      updatedAt: 'number',
    };
  }

  validate() {
    if(this.config) {
      $dara.Model.validateMap(this.config);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

