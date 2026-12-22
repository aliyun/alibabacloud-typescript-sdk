// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OfflineDerivedIndexRequestCommand extends $dara.Model {
  /**
   * @remarks
   * The list of derived metric IDs.
   * 
   * This parameter is required.
   */
  derivedIndexIdList?: number[];
  /**
   * @remarks
   * Optional. The reason for taking offline or the change description. Up to 128 characters. An empty string is used when omitted.
   * 
   * @example
   * Take derived metrics offline
   */
  offlineComment?: string;
  static names(): { [key: string]: string } {
    return {
      derivedIndexIdList: 'DerivedIndexIdList',
      offlineComment: 'OfflineComment',
    };
  }

  static types(): { [key: string]: any } {
    return {
      derivedIndexIdList: { 'type': 'array', 'itemType': 'number' },
      offlineComment: 'string',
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

export class OfflineDerivedIndexRequest extends $dara.Model {
  /**
   * @remarks
   * The request command.
   * 
   * This parameter is required.
   */
  command?: OfflineDerivedIndexRequestCommand;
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
   * The ID of the operation user.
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
      command: OfflineDerivedIndexRequestCommand,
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

