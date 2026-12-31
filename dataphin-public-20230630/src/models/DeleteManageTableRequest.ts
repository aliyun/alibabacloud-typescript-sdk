// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteManageTableRequestDeleteCommand extends $dara.Model {
  /**
   * @remarks
   * The table management ID (table GUID).
   * 
   * @example
   * t_1011
   */
  tableManageId?: string;
  /**
   * @remarks
   * The table name. This parameter is used for reverse lookup when the GUID is not provided.
   * 
   * @example
   * t_test
   */
  tableName?: string;
  static names(): { [key: string]: string } {
    return {
      tableManageId: 'TableManageId',
      tableName: 'TableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tableManageId: 'string',
      tableName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DeleteManageTableRequest extends $dara.Model {
  /**
   * @remarks
   * The table deletion command.
   */
  deleteCommand?: DeleteManageTableRequestDeleteCommand;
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
   * The project ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1231
   */
  projectId?: string;
  static names(): { [key: string]: string } {
    return {
      deleteCommand: 'DeleteCommand',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deleteCommand: DeleteManageTableRequestDeleteCommand,
      opTenantId: 'number',
      opUserId: 'string',
      projectId: 'string',
    };
  }

  validate() {
    if(this.deleteCommand && typeof (this.deleteCommand as any).validate === 'function') {
      (this.deleteCommand as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

