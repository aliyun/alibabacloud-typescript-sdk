// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetStackDeploymentsRequest extends $dara.Model {
  /**
   * @remarks
   * The configuration version, such as v1. The initial value is v1. The version number increments each time the stack is updated or refreshed and the configuration changes.
   * 
   * @example
   * v1
   */
  configVersion?: string;
  /**
   * @remarks
   * The deployment name.
   * 
   * @example
   * production
   */
  deploymentName?: string;
  /**
   * @remarks
   * The deployment number. The deployment number of each stack starts from 1 and increments each time a deployment is successfully triggered.
   * 
   * @example
   * 1
   */
  deploymentNo?: string;
  /**
   * @remarks
   * The page number. Pages start from 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page. Default value: 20. Minimum value: 1. Maximum value: 200.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The deployment status.
   * | Name | Description |
   * |------|------|
   * | Pending | The initial state after the deployment is created. |
   * | PriorityQueued | Queued with priority. |
   * | PlanQueued | The deployment is queued and waiting because no workflow is available after creation. |
   * | ApplyQueued | The deployment is queued and waiting because no workflow is available during execution. |
   * | Planning | The deployment is in the Plan phase. |
   * | Planned | The deployment has completed the Plan phase. |
   * | ConfigProactiveInProgress | The compliance pre-check is in progress. |
   * | ConfigProactiveSuccess | The compliance pre-check succeeded. |
   * | DetectInProgress | Drift detection is in progress. |
   * | ImportQueued | The deployment is queued and waiting because no workflow is available during import. |
   * | Importing | The deployment is in the Import phase. |
   * | Imported | The deployment has completed the Import phase. |
   * | StateQueued | The deployment is queued and waiting because no workflow is available during state command execution. |
   * | Stating | The deployment is executing the state command. |
   * | Stated | The deployment has completed the execution of the state command. |
   * | Confirmed | The deployment is confirmed after the Plan phase. |
   * | PlannedAndFinished | The deployment reaches the final state after the Plan phase because no differences are found. |
   * | Applying | The deployment is in the Apply phase. |
   * | Applied | The deployment has completed the Apply phase. |
   * | Discarded | The deployment is discarded and enters the final state. |
   * | Errored | An error occurred during the execution of the deployment, and it enters the final state. |
   * | ConfigProactiveFailure | The compliance pre-check failed. |
   * | Canceled | The execution of the deployment is canceled, and it enters the final state. |
   * 
   * @example
   * Applied
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      configVersion: 'configVersion',
      deploymentName: 'deploymentName',
      deploymentNo: 'deploymentNo',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configVersion: 'string',
      deploymentName: 'string',
      deploymentNo: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

