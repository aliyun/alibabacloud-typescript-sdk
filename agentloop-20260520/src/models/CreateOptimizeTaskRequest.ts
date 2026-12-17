// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateOptimizeTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The type-specific configurations. The example shows a draft configuration for RSIOptimize. Optional prompts for SkillOptimize use inline Markdown. The body is saved to inputs.prompt.content and must be non-empty UTF-8 text with a maximum size of 16 KiB.
   * 
   * @example
   * {"ioVersion":2}
   */
  config?: { [key: string]: any };
  /**
   * @remarks
   * The name of the optimization task. The name of a new service task is specified by the caller and must be unique within the same AgentSpace.
   * 
   * @example
   * efficiency-analysis
   */
  optimizeTaskName?: string;
  /**
   * @remarks
   * The initial status of the task. Valid values for persistent status are Enabled, Disabled, and Draft. Default value: Enabled. DryRun performs creation validation as Enabled and skips persistence if the validation succeeds.
   * 
   * @example
   * Enabled
   */
  status?: string;
  /**
   * @remarks
   * The types of tasks that can be created depend on the task capabilities enabled on the server. Valid types include SkillOptimize, EfficiencyAnalysis, SOPGeneration, EvalMining, PolicyMining, AssetMining, ToolReport, EnvironmentReport, PatternReport, RSIOptimize, IssueGeneration, FixIssue, and PackageRolloutScan. Historical ExperienceMining tasks can still be queried. Memory stores are managed through ContextStore.
   * 
   * @example
   * EfficiencyAnalysis
   */
  type?: string;
  /**
   * @remarks
   * The idempotency token.
   * 
   * @example
   * a1b2c3d4-1234-5678-90ab-cdef12345678
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'config',
      optimizeTaskName: 'optimizeTaskName',
      status: 'status',
      type: 'type',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      optimizeTaskName: 'string',
      status: 'string',
      type: 'string',
      clientToken: 'string',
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

