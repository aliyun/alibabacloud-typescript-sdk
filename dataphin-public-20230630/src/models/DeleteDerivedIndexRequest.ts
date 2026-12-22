// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteDerivedIndexRequestCommand extends $dara.Model {
  /**
   * @remarks
   * Optional. The reason for deletion or change description. Maximum of 128 characters. An empty string is used if omitted.
   * 
   * @example
   * Delete derived metric
   */
  deleteComment?: string;
  /**
   * @remarks
   * The list of derived metric IDs.
   * 
   * This parameter is required.
   */
  derivedIndexIdList?: number[];
  static names(): { [key: string]: string } {
    return {
      deleteComment: 'DeleteComment',
      derivedIndexIdList: 'DerivedIndexIdList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deleteComment: 'string',
      derivedIndexIdList: { 'type': 'array', 'itemType': 'number' },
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

export class DeleteDerivedIndexRequest extends $dara.Model {
  /**
   * @remarks
   * The request command.
   * 
   * This parameter is required.
   */
  command?: DeleteDerivedIndexRequestCommand;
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
   * Required. The positive integer ID of the target project. All derived metrics must belong to this project. Basic mode operates on the production environment, and standard mode operates on the development environment. You do not need to pass the Env parameter.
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
      command: DeleteDerivedIndexRequestCommand,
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

