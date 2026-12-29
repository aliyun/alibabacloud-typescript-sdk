// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTableColumnsRequest extends $dara.Model {
  /**
   * @remarks
   * The catalog of the asset table, which is the name of the business unit or project.
   * 
   * @example
   * LD_test01_dev
   */
  catalog?: string;
  /**
   * @remarks
   * Specifies whether to return the standards associated with the fields. Default value: false. Standards are queried only when this parameter is set to true.
   * 
   * @example
   * false
   */
  includeStandards?: boolean;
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
   * The GUID of the table. If this parameter is specified, it takes precedence, and the Catalog and TableName parameters are ignored even if they are specified.
   * 
   * @example
   * dp_ds_table_xxx
   */
  tableGuid?: string;
  /**
   * @remarks
   * The table name.
   * 
   * @example
   * t_test01
   */
  tableName?: string;
  static names(): { [key: string]: string } {
    return {
      catalog: 'Catalog',
      includeStandards: 'IncludeStandards',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      tableGuid: 'TableGuid',
      tableName: 'TableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalog: 'string',
      includeStandards: 'boolean',
      opTenantId: 'number',
      opUserId: 'string',
      tableGuid: 'string',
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

