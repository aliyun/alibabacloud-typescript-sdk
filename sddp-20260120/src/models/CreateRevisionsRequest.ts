// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateRevisionsRequestRevisionList extends $dara.Model {
  /**
   * @remarks
   * The name of the column.
   * 
   * @example
   * example_column
   */
  columnName?: string;
  /**
   * @remarks
   * The data source ID of the asset to be corrected. Specify the DataAssetSourceId from the detection results.
   * 
   * @example
   * 1
   */
  dataAssetSourceId?: string;
  /**
   * @remarks
   * The name of the database.
   * 
   * @example
   * SampleName
   */
  dataSourceName?: string;
  /**
   * @remarks
   * The ID of the data asset instance.
   * 
   * @example
   * rm-example001
   */
  instanceId?: string;
  /**
   * @remarks
   * The product name.
   * 
   * @example
   * RDS
   */
  productCode?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-zhangjiakou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the risk level after correction. If not specified, the system determines the risk level based on the correction rule.
   * 
   * @example
   * 1
   */
  revisionRiskLevelId?: number;
  /**
   * @remarks
   * The ID of the detection rule to be used after correction.
   * 
   * @example
   * 1
   */
  revisionRuleId?: number;
  /**
   * @remarks
   * The name of the table.
   * 
   * @example
   * example_table
   */
  tableName?: string;
  /**
   * @remarks
   * The ID of the task that generated the detection results to be corrected.
   * 
   * @example
   * 1
   */
  taskId?: number;
  /**
   * @remarks
   * The ID of the detection template used for correction. If not specified, the primary detection template of the current account is used.
   * 
   * @example
   * 1
   */
  templateId?: number;
  static names(): { [key: string]: string } {
    return {
      columnName: 'ColumnName',
      dataAssetSourceId: 'DataAssetSourceId',
      dataSourceName: 'DataSourceName',
      instanceId: 'InstanceId',
      productCode: 'ProductCode',
      regionId: 'RegionId',
      revisionRiskLevelId: 'RevisionRiskLevelId',
      revisionRuleId: 'RevisionRuleId',
      tableName: 'TableName',
      taskId: 'TaskId',
      templateId: 'TemplateId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      columnName: 'string',
      dataAssetSourceId: 'string',
      dataSourceName: 'string',
      instanceId: 'string',
      productCode: 'string',
      regionId: 'string',
      revisionRiskLevelId: 'number',
      revisionRuleId: 'number',
      tableName: 'string',
      taskId: 'number',
      templateId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateRevisionsRequest extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]**
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to synchronize the changes to associated read-only instances. Default value: false.
   */
  isSyncReadOnlyResult?: boolean;
  /**
   * @remarks
   * The list of detection results to be corrected. Each item corresponds to a column to be corrected. If the list is empty, no correction records are created.
   */
  revisionList?: CreateRevisionsRequestRevisionList[];
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      isSyncReadOnlyResult: 'IsSyncReadOnlyResult',
      revisionList: 'RevisionList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      isSyncReadOnlyResult: 'boolean',
      revisionList: { 'type': 'array', 'itemType': CreateRevisionsRequestRevisionList },
    };
  }

  validate() {
    if(Array.isArray(this.revisionList)) {
      $dara.Model.validateArray(this.revisionList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

