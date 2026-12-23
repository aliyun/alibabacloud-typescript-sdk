// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RunPipelineResponseBody extends $dara.Model {
  /**
   * @remarks
   * The name of the AgentSpace where the pipeline is located.
   * 
   * @example
   * my-agent-space
   */
  agentSpaceName?: string;
  /**
   * @remarks
   * The name of the pipeline.
   * 
   * @example
   * my-pipeline
   */
  pipelineName?: string;
  /**
   * @remarks
   * The request ID used to locate the request during troubleshooting.
   * 
   * @example
   * 9ACFB10A-1B2C-3D4E-5F6G-7H8I9J0K1L2M
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the run created by this trigger.
   * 
   * @example
   * run-20260101-0001
   */
  runId?: string;
  /**
   * @remarks
   * The current status of the run. The status is typically Pending after the run is enqueued.
   * 
   * @example
   * Pending
   */
  status?: string;
  /**
   * @remarks
   * The trigger type. A standard run returns RunOnce, and a historical backfill returns Backfill. If a retry uses the same client token, the trigger type of the original run is returned.
   * 
   * @example
   * Backfill
   */
  triggerType?: string;
  static names(): { [key: string]: string } {
    return {
      agentSpaceName: 'agentSpaceName',
      pipelineName: 'pipelineName',
      requestId: 'requestId',
      runId: 'runId',
      status: 'status',
      triggerType: 'triggerType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentSpaceName: 'string',
      pipelineName: 'string',
      requestId: 'string',
      runId: 'string',
      status: 'string',
      triggerType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

