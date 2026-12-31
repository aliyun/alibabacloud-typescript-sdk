// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RefreshTableMetadataRequestRefreshCommand extends $dara.Model {
  /**
   * @remarks
   * Required only for the three types of logical tables. Specify the business unit name.
   * 
   * @example
   * sales
   */
  bizUnitName?: string;
  /**
   * @remarks
   * Required only for CATALOG_TABLE. Specify the catalog name.
   * 
   * @example
   * demo_catalog
   */
  catalogName?: string;
  /**
   * @remarks
   * Required only for PHYSICAL_TABLE. Specify the project name.
   * 
   * @example
   * demo_dev
   */
  projectName?: string;
  /**
   * @remarks
   * The table name. For Catalog tables, specify the value in the schema.table format.
   * 
   * This parameter is required.
   * 
   * @example
   * orders
   */
  tableName?: string;
  /**
   * @remarks
   * The table type is case-sensitive. Use PHYSICAL_TABLE for physical tables and views in regular projects, and CATALOG_TABLE for OneCatalog tables. If logical table synchronization is supported, you can select DIM_NORMAL, FACT_PROCESS, or SUM_BIZ_UNIT.
   * 
   * This parameter is required.
   * 
   * @example
   * PHYSICAL_TABLE
   */
  tableType?: string;
  static names(): { [key: string]: string } {
    return {
      bizUnitName: 'BizUnitName',
      catalogName: 'CatalogName',
      projectName: 'ProjectName',
      tableName: 'TableName',
      tableType: 'TableType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizUnitName: 'string',
      catalogName: 'string',
      projectName: 'string',
      tableName: 'string',
      tableType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RefreshTableMetadataRequest extends $dara.Model {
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
   * The ID of the operator user.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Refreshes a single table at a time, which can be used for source tables that are not yet recorded. Specify only one of ProjectName, CatalogName, or BizUnitName based on the table type. If the source table has been deleted, residual records in the asset inventory may be cleared and a response indicating that the table does not exist may be returned.
   * 
   * This parameter is required.
   */
  refreshCommand?: RefreshTableMetadataRequestRefreshCommand;
  static names(): { [key: string]: string } {
    return {
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      refreshCommand: 'RefreshCommand',
    };
  }

  static types(): { [key: string]: any } {
    return {
      opTenantId: 'number',
      opUserId: 'string',
      refreshCommand: RefreshTableMetadataRequestRefreshCommand,
    };
  }

  validate() {
    if(this.refreshCommand && typeof (this.refreshCommand as any).validate === 'function') {
      (this.refreshCommand as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

