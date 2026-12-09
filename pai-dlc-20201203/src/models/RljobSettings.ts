// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RLJobSettings extends $dara.Model {
  /**
   * @remarks
   * The key-value conventions for advanced settings inherited from DLC. Runtime values must be strings and keys cannot be empty. Whether specific options take effect depends on the support of the runtime environment.
   * 
   * @example
   * {"EnableDinD":"true"}
   */
  advancedSettings?: { [key: string]: any };
  /**
   * @remarks
   * The ID of the user associated with the job, which follows the trusted caller rules of DLC.
   * 
   * @example
   * 166924
   */
  businessUserId?: string;
  /**
   * @remarks
   * The caller identifier, which is consistent with DLC Settings.Caller.
   * 
   * @example
   * pai-cli
   */
  caller?: string;
  /**
   * @remarks
   * The RDMA configuration inherited from DLC, where its effectiveness depends on the quota and runtime environment.
   * 
   * @example
   * true
   */
  enableRDMA?: boolean;
  /**
   * @remarks
   * The workflow ID, which is consistent with DLC Settings.PipelineId.
   * 
   * @example
   * pid-123456
   */
  pipelineId?: string;
  /**
   * @remarks
   * The DLC job tags, where the scenario uses rls.scene.
   * 
   * @example
   * {"rls.scene":"code-rl"}
   */
  tags?: { [key: string]: string };
  static names(): { [key: string]: string } {
    return {
      advancedSettings: 'AdvancedSettings',
      businessUserId: 'BusinessUserId',
      caller: 'Caller',
      enableRDMA: 'EnableRDMA',
      pipelineId: 'PipelineId',
      tags: 'Tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      advancedSettings: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      businessUserId: 'string',
      caller: 'string',
      enableRDMA: 'boolean',
      pipelineId: 'string',
      tags: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
    };
  }

  validate() {
    if(this.advancedSettings) {
      $dara.Model.validateMap(this.advancedSettings);
    }
    if(this.tags) {
      $dara.Model.validateMap(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

