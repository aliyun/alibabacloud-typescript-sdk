// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSummaryTableResponseBodyDataPartitions extends $dara.Model {
  /**
   * @remarks
   * The ID of the logical field, which is used to identify a primary key or partition field.
   * 
   * @example
   * 223554
   */
  attributeId?: number;
  /**
   * @remarks
   * The data type of the field. The specific type depends on the computing engine and field definition.
   * 
   * @example
   * STRING
   */
  dataType?: string;
  /**
   * @remarks
   * The Chinese name of the partition field.
   * 
   * @example
   * 时间分区
   */
  displayName?: string;
  /**
   * @remarks
   * The English name of the partition field.
   * 
   * @example
   * ds
   */
  name?: string;
  /**
   * @remarks
   * The ID of the associated dimension table. This field can be empty if no dimension table is associated.
   * 
   * @example
   * 223396
   */
  refDimensionId?: number;
  /**
   * @remarks
   * The English name of the role of the same dimension table in the current association.
   * 
   * @example
   * dim_c21c3ac0an
   */
  refDimensionRole?: string;
  /**
   * @remarks
   * The Chinese name of the associated dimension role.
   * 
   * @example
   * 关联普通维度
   */
  refDimensionRoleDisplayName?: string;
  /**
   * @remarks
   * The sequence of the field within its field group.
   * 
   * @example
   * 1
   */
  sequence?: number;
  /**
   * @remarks
   * The time partition type. Valid values: 1 (day), 2 (hour), and 3 (minute). This field can be empty for non-time partition fields.
   * 
   * @example
   * 1
   */
  timePartitionType?: number;
  static names(): { [key: string]: string } {
    return {
      attributeId: 'AttributeId',
      dataType: 'DataType',
      displayName: 'DisplayName',
      name: 'Name',
      refDimensionId: 'RefDimensionId',
      refDimensionRole: 'RefDimensionRole',
      refDimensionRoleDisplayName: 'RefDimensionRoleDisplayName',
      sequence: 'Sequence',
      timePartitionType: 'TimePartitionType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributeId: 'number',
      dataType: 'string',
      displayName: 'string',
      name: 'string',
      refDimensionId: 'number',
      refDimensionRole: 'string',
      refDimensionRoleDisplayName: 'string',
      sequence: 'number',
      timePartitionType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSummaryTableResponseBodyDataPhysicalColumns extends $dara.Model {
  /**
   * @remarks
   * The data type of the field. The specific type depends on the computing engine and field definition.
   * 
   * @example
   * BIGINT
   */
  dataType?: string;
  /**
   * @remarks
   * The Chinese name of the physical column.
   * 
   * @example
   * 联调金额
   */
  displayName?: string;
  /**
   * @remarks
   * The ID of the physical column, used to identify the physical field.
   * 
   * @example
   * 223522
   */
  id?: number;
  /**
   * @remarks
   * The ID of the dimension table associated with the physical column. This field is empty if no association exists.
   * 
   * @example
   * 223396
   */
  joinDimId?: number;
  /**
   * @remarks
   * The English name of the physical column.
   * 
   * @example
   * rpc_amount
   */
  name?: string;
  /**
   * @remarks
   * The name of the corresponding partition field.
   * 
   * @example
   * ds
   */
  partitionName?: string;
  /**
   * @remarks
   * The name of the source column for the physical column.
   * 
   * @example
   * rpc_amount
   */
  sourceColumnName?: string;
  /**
   * @remarks
   * The name of the source table for the physical column.
   * 
   * @example
   * fct_c21c3ac0af
   */
  sourceTableName?: string;
  static names(): { [key: string]: string } {
    return {
      dataType: 'DataType',
      displayName: 'DisplayName',
      id: 'Id',
      joinDimId: 'JoinDimId',
      name: 'Name',
      partitionName: 'PartitionName',
      sourceColumnName: 'SourceColumnName',
      sourceTableName: 'SourceTableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataType: 'string',
      displayName: 'string',
      id: 'number',
      joinDimId: 'number',
      name: 'string',
      partitionName: 'string',
      sourceColumnName: 'string',
      sourceTableName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSummaryTableResponseBodyDataPrimaryKeys extends $dara.Model {
  /**
   * @remarks
   * The ID of the logical field, which is used to identify a primary key or partition field.
   * 
   * @example
   * 223555
   */
  attributeId?: number;
  /**
   * @remarks
   * The data type of the field. The specific type depends on the computing engine and field definition.
   * 
   * @example
   * BIGINT
   */
  dataType?: string;
  /**
   * @remarks
   * The Chinese name of the primary key field.
   * 
   * @example
   * c21c3ac0aon_主键
   */
  displayName?: string;
  /**
   * @remarks
   * The English name of the primary key field.
   * 
   * @example
   * c21c3ac0aon_id
   */
  name?: string;
  /**
   * @remarks
   * The ID of the associated dimension table. This field can be empty if no dimension table is associated.
   * 
   * @example
   * 223396
   */
  refDimensionId?: number;
  /**
   * @remarks
   * The English name of the role of the same dimension table in the current association.
   * 
   * @example
   * dim_c21c3ac0an
   */
  refDimensionRole?: string;
  /**
   * @remarks
   * The Chinese name of the associated dimension role.
   * 
   * @example
   * 关联普通维度
   */
  refDimensionRoleDisplayName?: string;
  /**
   * @remarks
   * The sequence of the field within its field group.
   * 
   * @example
   * 1
   */
  sequence?: number;
  /**
   * @remarks
   * The time partition type. Valid values: 1 (day), 2 (hour), and 3 (minute). This field can be empty for non-time partition fields.
   * 
   * @example
   * 1
   */
  timePartitionType?: number;
  static names(): { [key: string]: string } {
    return {
      attributeId: 'AttributeId',
      dataType: 'DataType',
      displayName: 'DisplayName',
      name: 'Name',
      refDimensionId: 'RefDimensionId',
      refDimensionRole: 'RefDimensionRole',
      refDimensionRoleDisplayName: 'RefDimensionRoleDisplayName',
      sequence: 'Sequence',
      timePartitionType: 'TimePartitionType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributeId: 'number',
      dataType: 'string',
      displayName: 'string',
      name: 'string',
      refDimensionId: 'number',
      refDimensionRole: 'string',
      refDimensionRoleDisplayName: 'string',
      sequence: 'number',
      timePartitionType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSummaryTableResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the business unit to which the aggregate table belongs. Use this value when calling GetSummaryTable.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * The business description of the aggregate table.
   * 
   * @example
   * Daily aggregation of derived metrics for the joint debugging object
   */
  description?: string;
  /**
   * @remarks
   * The development status of the aggregate table. Valid values: DRAFT (draft), DEVELOPING (developing), and SUBMITTED (submitted).
   * 
   * @example
   * SUBMITTED
   */
  devStatus?: string;
  /**
   * @remarks
   * The array of dimension table IDs that make up the statistical granularity.
   */
  dimIds?: number[];
  /**
   * @remarks
   * The Chinese name of the aggregate table.
   * 
   * @example
   * 联调对象c21c3ac0an_天_汇总表_天
   */
  displayName?: string;
  /**
   * @remarks
   * The Chinese name of the statistical granularity.
   * 
   * @example
   * 联调对象c21c3ac0an_天
   */
  granularityDisplayName?: string;
  /**
   * @remarks
   * The ID of the statistical granularity. You can use this ID to identify aggregate tables of the same granularity. Do not use it as a ModelId.
   * 
   * @example
   * 223551
   */
  granularityId?: number;
  /**
   * @remarks
   * The English name of the statistical granularity.
   * 
   * @example
   * c21c3ac0aon_df
   */
  granularityName?: string;
  /**
   * @remarks
   * The ID of the aggregate table. You can use this ID together with BizUnitId and Env to query details, or use it with ProjectId when taking the table offline or deleting it.
   * 
   * @example
   * 223553
   */
  modelId?: number;
  /**
   * @remarks
   * The lifecycle settings of the aggregate table. This field is empty if not configured.
   * 
   * @example
   * 36000
   */
  modelLifecycle?: number;
  /**
   * @remarks
   * The English name of the aggregate table.
   * 
   * @example
   * dws_c21c3ac0aon
   */
  name?: string;
  /**
   * @remarks
   * The list of partition fields. For the time partition type, see TimePartitionType.
   */
  partitions?: GetSummaryTableResponseBodyDataPartitions[];
  /**
   * @remarks
   * The period type of the aggregate table. Valid values: DAY (day), HOUR (hour), and MINUTE (minute).
   * 
   * @example
   * DAY
   */
  periodType?: string;
  /**
   * @remarks
   * The physical columns and source mappings of the current aggregate table.
   */
  physicalColumns?: GetSummaryTableResponseBodyDataPhysicalColumns[];
  /**
   * @remarks
   * The list of primary key fields of the aggregate table. The field order is identified by Sequence.
   */
  primaryKeys?: GetSummaryTableResponseBodyDataPrimaryKeys[];
  /**
   * @remarks
   * The ID of the project to which the aggregate table belongs. Use this value when calling OfflineSummaryTable, DeleteSummaryTable, and the subsequent GetModelAsyncResult.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      bizUnitId: 'BizUnitId',
      description: 'Description',
      devStatus: 'DevStatus',
      dimIds: 'DimIds',
      displayName: 'DisplayName',
      granularityDisplayName: 'GranularityDisplayName',
      granularityId: 'GranularityId',
      granularityName: 'GranularityName',
      modelId: 'ModelId',
      modelLifecycle: 'ModelLifecycle',
      name: 'Name',
      partitions: 'Partitions',
      periodType: 'PeriodType',
      physicalColumns: 'PhysicalColumns',
      primaryKeys: 'PrimaryKeys',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizUnitId: 'number',
      description: 'string',
      devStatus: 'string',
      dimIds: { 'type': 'array', 'itemType': 'number' },
      displayName: 'string',
      granularityDisplayName: 'string',
      granularityId: 'number',
      granularityName: 'string',
      modelId: 'number',
      modelLifecycle: 'number',
      name: 'string',
      partitions: { 'type': 'array', 'itemType': GetSummaryTableResponseBodyDataPartitions },
      periodType: 'string',
      physicalColumns: { 'type': 'array', 'itemType': GetSummaryTableResponseBodyDataPhysicalColumns },
      primaryKeys: { 'type': 'array', 'itemType': GetSummaryTableResponseBodyDataPrimaryKeys },
      projectId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.dimIds)) {
      $dara.Model.validateArray(this.dimIds);
    }
    if(Array.isArray(this.partitions)) {
      $dara.Model.validateArray(this.partitions);
    }
    if(Array.isArray(this.physicalColumns)) {
      $dara.Model.validateArray(this.physicalColumns);
    }
    if(Array.isArray(this.primaryKeys)) {
      $dara.Model.validateArray(this.primaryKeys);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSummaryTableResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code of the request. If the request fails, use this code together with Message to troubleshoot parameter, permission, or business validation errors.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The basic information, granularity, and field structure of the specified aggregate table.
   */
  data?: GetSummaryTableResponseBodyData;
  /**
   * @remarks
   * The HTTP status code of the current request. The success of the business operation is determined by the Success field and the specific operation result.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The description of the request result. If the request fails, use this message together with Code and RequestId to locate the issue.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The trace ID of the current request. Provide this value when troubleshooting API errors. Do not use it as a model ID or an asynchronous query credential.
   * 
   * @example
   * 75DD06F8-1661-5A6E-B0A6-7E23133BDC60
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the current request is successful. If the value is false, check Code and Message. If the value is true, read Data.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetSummaryTableResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

