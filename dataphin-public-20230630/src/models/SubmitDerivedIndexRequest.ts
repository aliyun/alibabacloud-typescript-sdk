// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitDerivedIndexRequestCommand extends $dara.Model {
  /**
   * @remarks
   * The list of derived metric IDs.
   * 
   * This parameter is required.
   */
  derivedIndexIdList?: number[];
  /**
   * @remarks
   * Optional. The submission reason or change description. Recommended maximum length: 128 characters.
   * 
   * @example
   * Submit derived metrics
   */
  submitComment?: string;
  static names(): { [key: string]: string } {
    return {
      derivedIndexIdList: 'DerivedIndexIdList',
      submitComment: 'SubmitComment',
    };
  }

  static types(): { [key: string]: any } {
    return {
      derivedIndexIdList: { 'type': 'array', 'itemType': 'number' },
      submitComment: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.derivedIndexIdList)) {
      $dara.Model.validateArray(this.derivedIndexIdList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitDerivedIndexRequest extends $dara.Model {
  /**
   * @remarks
   * The request command.
   * 
   * This parameter is required.
   */
  command?: SubmitDerivedIndexRequestCommand;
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
   * The operating user ID.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Required. The positive integer ID of the target project. All derived metrics must belong to this project. Basic mode operates on the production environment, and standard mode operates on the development environment. You do not need to pass Env.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      command: 'Command',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      command: SubmitDerivedIndexRequestCommand,
      opTenantId: 'number',
      opUserId: 'string',
      projectId: 'number',
    };
  }

  validate() {
    if(this.command && typeof (this.command as any).validate === 'function') {
      (this.command as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

