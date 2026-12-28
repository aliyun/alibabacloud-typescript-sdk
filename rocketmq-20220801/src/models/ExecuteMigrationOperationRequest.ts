// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExecuteMigrationOperationRequestOperationParam extends $dara.Model {
  /**
   * @remarks
   * The parameter information. The parameter type is a JSON string. Refer to the examples.
   * 
   * Valid values for the action field:
   * - MIGRATE_FORWARD: migrate forward
   * - MIGRATE_BACKWARD: migrate backward
   * 
   * Valid values for the targetStage field:
   *   - MIGRATE_WAIT: read and write the source cluster
   *   - DOUBLE_READ: write to the source cluster with redundant reads
   *   - SWITCH_WRITE: write to the destination cluster with redundant reads
   *   - MIGRATE_FINISH: read and write the destination cluster
   * 
   * 
   * > 
   * > - For migrating forward, you can only advance to the next stage sequentially.
   * > - For rolling back, you can roll back to any previous stage.
   * 
   * @example
   * Migrate forward: {"action":"MIGRATE_FORWARD","targetStage":"MIGRATE_FINISH"}
   * 
   * Migrate backward: {"action":"MIGRATE_BACKWARD","targetStage":"MIGRATE_WAIT"}
   */
  paramData?: any;
  static names(): { [key: string]: string } {
    return {
      paramData: 'paramData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      paramData: 'any',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ExecuteMigrationOperationRequest extends $dara.Model {
  /**
   * @remarks
   * The operation parameters.
   */
  operationParam?: ExecuteMigrationOperationRequestOperationParam;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * rmq-cn-x0r37kel***
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      operationParam: 'operationParam',
      instanceId: 'instanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      operationParam: ExecuteMigrationOperationRequestOperationParam,
      instanceId: 'string',
    };
  }

  validate() {
    if(this.operationParam && typeof (this.operationParam as any).validate === 'function') {
      (this.operationParam as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

