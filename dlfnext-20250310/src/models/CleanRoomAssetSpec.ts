// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomAssetSpec extends $dara.Model {
  /**
   * @remarks
   * The alias of the asset in the Clean Room. The alias must be unique within the same participant and match the regular expression [a-z][a-z0-9_]{0,63}.
   * 
   * This parameter is required.
   * 
   * @example
   * users
   */
  alias?: string;
  /**
   * @remarks
   * Specifies whether to authorize all columns of the source table. Valid values:
   * - true: Authorizes all columns. The columns parameter must be empty.
   * - false: Authorizes only the columns specified by the columns parameter.
   * 
   * @example
   * false
   */
  allColumns?: boolean;
  /**
   * @remarks
   * The object type of the asset to register. Currently, only TABLE is supported.
   * 
   * This parameter is required.
   * 
   * @example
   * TABLE
   */
  assetType?: string;
  /**
   * @remarks
   * The ID of the DLF Paimon catalog where the source table resides. The catalog must belong to the caller\"s account, be in the RUNNING state, and be a non-shared Paimon catalog.
   * 
   * This parameter is required.
   * 
   * @example
   * clg-paimon-0123456789abcdef0123456789abcdef
   */
  catalogId?: string;
  /**
   * @remarks
   * The subset of column names authorized to be visible in the Clean Room. This parameter must be omitted or left empty when allColumns is set to true, and must not be empty when allColumns is set to false. If both allColumns and columns are omitted, all columns are authorized by default.
   */
  columns?: string[];
  /**
   * @remarks
   * The data security level of the asset. Currently, only L1 is supported.
   * 
   * This parameter is required.
   * 
   * @example
   * L1
   */
  dataLevel?: string;
  /**
   * @remarks
   * The name of the database where the source table resides.
   * 
   * This parameter is required.
   * 
   * @example
   * analytics_db
   */
  databaseName?: string;
  /**
   * @remarks
   * The name of the source managed Paimon table. External tables, branch tables, SSE-KMS encrypted tables, and tables containing BLOB columns are not supported. The caller must have the SELECT permission on the table.
   * 
   * This parameter is required.
   * 
   * @example
   * user_profiles
   */
  tableName?: string;
  static names(): { [key: string]: string } {
    return {
      alias: 'alias',
      allColumns: 'allColumns',
      assetType: 'assetType',
      catalogId: 'catalogId',
      columns: 'columns',
      dataLevel: 'dataLevel',
      databaseName: 'databaseName',
      tableName: 'tableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      allColumns: 'boolean',
      assetType: 'string',
      catalogId: 'string',
      columns: { 'type': 'array', 'itemType': 'string' },
      dataLevel: 'string',
      databaseName: 'string',
      tableName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.columns)) {
      $dara.Model.validateArray(this.columns);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

