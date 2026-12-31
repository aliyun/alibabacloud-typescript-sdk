// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ClearKgDataRequestClearCommand extends $dara.Model {
  /**
   * @remarks
   * The selected entity type codes.
   */
  entityTypeCodes?: string[];
  /**
   * @remarks
   * Specifies whether to resume the failed original tasks in the current workspace.
   */
  isRetry?: boolean;
  /**
   * @remarks
   * The selected relation type codes.
   */
  relationTypeCodes?: string[];
  /**
   * @remarks
   * The workspace ID.
   * 
   * This parameter is required.
   * 
   * @example
   * wk01
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      entityTypeCodes: 'EntityTypeCodes',
      isRetry: 'IsRetry',
      relationTypeCodes: 'RelationTypeCodes',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      entityTypeCodes: { 'type': 'array', 'itemType': 'string' },
      isRetry: 'boolean',
      relationTypeCodes: { 'type': 'array', 'itemType': 'string' },
      workspaceId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.entityTypeCodes)) {
      $dara.Model.validateArray(this.entityTypeCodes);
    }
    if(Array.isArray(this.relationTypeCodes)) {
      $dara.Model.validateArray(this.relationTypeCodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ClearKgDataRequest extends $dara.Model {
  /**
   * @remarks
   * The command to clear the knowledge graph data.
   * 
   * This parameter is required.
   */
  clearCommand?: ClearKgDataRequestClearCommand;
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
  static names(): { [key: string]: string } {
    return {
      clearCommand: 'ClearCommand',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clearCommand: ClearKgDataRequestClearCommand,
      opTenantId: 'number',
      opUserId: 'string',
    };
  }

  validate() {
    if(this.clearCommand && typeof (this.clearCommand as any).validate === 'function') {
      (this.clearCommand as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

