// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SwitchBatchTaskTypeRequestSwitchCommand extends $dara.Model {
  /**
   * @remarks
   * The ID of the file in the folder tree to which the node belongs.
   * 
   * This parameter is required.
   * 
   * @example
   * 7176758077577280
   */
  fileId?: number;
  /**
   * @remarks
   * The project ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 7128268454335680
   */
  projectId?: number;
  /**
   * @remarks
   * The target task type. Valid values:
   * - 1: Scheduled task.
   * - 3: Manual task.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  targetScheduleType?: number;
  static names(): { [key: string]: string } {
    return {
      fileId: 'FileId',
      projectId: 'ProjectId',
      targetScheduleType: 'TargetScheduleType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileId: 'number',
      projectId: 'number',
      targetScheduleType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SwitchBatchTaskTypeRequest extends $dara.Model {
  /**
   * @remarks
   * The tenant ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 30001011
   */
  opTenantId?: number;
  /**
   * @remarks
   * The ID of the operator.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * The command to switch the offline task type.
   */
  switchCommand?: SwitchBatchTaskTypeRequestSwitchCommand;
  static names(): { [key: string]: string } {
    return {
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      switchCommand: 'SwitchCommand',
    };
  }

  static types(): { [key: string]: any } {
    return {
      opTenantId: 'number',
      opUserId: 'string',
      switchCommand: SwitchBatchTaskTypeRequestSwitchCommand,
    };
  }

  validate() {
    if(this.switchCommand && typeof (this.switchCommand as any).validate === 'function') {
      (this.switchCommand as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

