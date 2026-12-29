// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateFactTableRequestCommandAttributesDependencies extends $dara.Model {
  /**
   * @remarks
   * Required for each Dependencies element. The AliasName defined in Sources, such as src. Matching is case-insensitive.
   * 
   * @example
   * src
   */
  aliasName?: string;
  /**
   * @remarks
   * Required for each Dependencies element. A non-empty array of source field names, such as ["order_id","amount"]. Specify the source field names without alias prefixes. Empty items are not accepted.
   */
  fieldNames?: string[];
  static names(): { [key: string]: string } {
    return {
      aliasName: 'AliasName',
      fieldNames: 'FieldNames',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliasName: 'string',
      fieldNames: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.fieldNames)) {
      $dara.Model.validateArray(this.fieldNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateFactTableRequestCommandAttributesRelations extends $dara.Model {
  /**
   * @remarks
   * Required and cannot be empty when RelationType is set to USE_DEFAULT. Used for unmatched dimension values. Can be omitted when RelationType is set to KEEP_ORIGINAL.
   * 
   * @example
   * -1
   */
  defaultValue?: string;
  /**
   * @remarks
   * Optional. The partition mapping type. Valid values:
   * - TIME_ALIGN: Aligns by time. This is the default value.
   * - MAXPT_ALIGN: Uses the latest partition.
   * When referencing an hourly dimension, only hourly or minute tables can be aligned by time. When referencing a minute dimension, only minute tables can be aligned by time.
   * 
   * @example
   * TIME_ALIGN
   */
  partitionMappingType?: string;
  /**
   * @remarks
   * Required for each relation. The model ID of the referenced dimension table that you have view permissions for. You can select it from the DIM results of the ListLogicalTables operation.
   * 
   * @example
   * 223396
   */
  refDimId?: number;
  /**
   * @remarks
   * Optional. The processing method when a dimension value is not matched. Valid values:
   * - KEEP_ORIGINAL: Retains the original value. This is the default value.
   * - USE_DEFAULT: Uses the specified default value. You must also specify DefaultValue.
   * 
   * @example
   * USE_DEFAULT
   */
  relationType?: string;
  /**
   * @remarks
   * Required for each relation. A non-empty dimension role identifier, such as buyer. Different business roles referencing the same dimension should be named separately.
   * 
   * @example
   * dim_c21c3ac0an
   */
  role?: string;
  /**
   * @remarks
   * Optional. The Chinese name of the role, such as 买家. Used for display purposes only and cannot replace Role.
   * 
   * @example
   * 关联普通维度
   */
  roleDisplayName?: string;
  static names(): { [key: string]: string } {
    return {
      defaultValue: 'DefaultValue',
      partitionMappingType: 'PartitionMappingType',
      refDimId: 'RefDimId',
      relationType: 'RelationType',
      role: 'Role',
      roleDisplayName: 'RoleDisplayName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultValue: 'string',
      partitionMappingType: 'string',
      refDimId: 'number',
      relationType: 'string',
      role: 'string',
      roleDisplayName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateFactTableRequestCommandAttributes extends $dara.Model {
  /**
   * @remarks
   * The attribute type for common fields. Valid values:
   * - REF: Common attribute. This is the default value for new fields.
   * - MEASURE: Measure.
   * - EVENT_TIME: Event time. Supported by event and process tables.
   * - BIZ_PROCESS_BEGIN_TIME: Start time. Supported only by process tables.
   * - BIZ_PROCESS_END_TIME: End time. Supported only by process tables.
   * - SNAP_TIME: Snapshot time. Supported only by snapshot tables.
   * Omit this parameter when retaining system partitions. Primary keys are identified by the PrimaryKey parameter.
   * 
   * @example
   * REF
   */
  attributeType?: string;
  /**
   * @remarks
   * Used only for the EVENT_TIME field of process fact tables. Required when adding such a field. For existing fields, you can retain the original value. Pass the ID of an online event business process. Do not pass this parameter for other fields.
   * 
   * @example
   * 223386
   */
  bizProcessId?: number;
  /**
   * @remarks
   * Required for new fields. The data type supported by the computing engine, such as BIGINT or STRING. Can be omitted when modifying existing fields. You cannot change the data type of system partition fields.
   * 
   * @example
   * BIGINT
   */
  dataType?: string;
  /**
   * @remarks
   * The list of source fields read by this field. Each item corresponds to a source alias. If specified, the list is fully replaced. Pass [] to clear it. If omitted, the original list is retained. When modifying a source alias, update the references here accordingly.
   */
  dependencies?: UpdateFactTableRequestCommandAttributesDependencies[];
  /**
   * @remarks
   * Optional. The meaning or usage instructions of the field, applicable only to the current field. If omitted, the original value is retained.
   * 
   * @example
   * Primary key of the associated common dimension
   */
  description?: string;
  /**
   * @remarks
   * Optional. The Chinese name of the field. If omitted when updating an existing field, the original value is retained.
   * 
   * @example
   * 关联普通维度
   */
  displayName?: string;
  /**
   * @remarks
   * The calculation or value retrieval expression for the target field, such as src.order_id. When referencing source fields, the alias must correspond to Sources, and the referenced fields must be listed in Dependencies. If omitted, the original expression is retained.
   * 
   * @example
   * src.rpc_dim_id
   */
  fieldLogicFragment?: string;
  /**
   * @remarks
   * Required when modifying an existing field. The field ID from the draft details. Each ID can appear only once. Omit Id for new fields. You cannot use array subscripts or field names instead of IDs.
   * 
   * @example
   * 223521
   */
  id?: number;
  /**
   * @remarks
   * Required for new fields. Omit for existing fields to retain the original name. Field names in the table are case-insensitive and must be unique. You cannot rename system partition fields.
   * 
   * @example
   * rpc_dim_id
   */
  name?: string;
  /**
   * @remarks
   * Specifies whether the field is a partition field. System partitions must retain their original IDs and cannot be changed to common fields. Partition fields cannot be set as primary keys or associated with dimensions.
   * 
   * @example
   * false
   */
  partition?: boolean;
  /**
   * @remarks
   * Specifies whether the field is a primary key. Partition fields cannot be set as primary keys. If omitted for new fields, the default value is false. If omitted for existing fields, the original value is retained. A fact table can have at most one primary key.
   * 
   * @example
   * false
   */
  primaryKey?: boolean;
  /**
   * @remarks
   * Non-partition fields can be associated with dimensions. If specified, the list is fully replaced. If omitted, the original list is retained. Pass [] to remove all associations. Partition fields cannot have non-empty associations.
   */
  relations?: UpdateFactTableRequestCommandAttributesRelations[];
  static names(): { [key: string]: string } {
    return {
      attributeType: 'AttributeType',
      bizProcessId: 'BizProcessId',
      dataType: 'DataType',
      dependencies: 'Dependencies',
      description: 'Description',
      displayName: 'DisplayName',
      fieldLogicFragment: 'FieldLogicFragment',
      id: 'Id',
      name: 'Name',
      partition: 'Partition',
      primaryKey: 'PrimaryKey',
      relations: 'Relations',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributeType: 'string',
      bizProcessId: 'number',
      dataType: 'string',
      dependencies: { 'type': 'array', 'itemType': UpdateFactTableRequestCommandAttributesDependencies },
      description: 'string',
      displayName: 'string',
      fieldLogicFragment: 'string',
      id: 'number',
      name: 'string',
      partition: 'boolean',
      primaryKey: 'boolean',
      relations: { 'type': 'array', 'itemType': UpdateFactTableRequestCommandAttributesRelations },
    };
  }

  validate() {
    if(Array.isArray(this.dependencies)) {
      $dara.Model.validateArray(this.dependencies);
    }
    if(Array.isArray(this.relations)) {
      $dara.Model.validateArray(this.relations);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateFactTableRequestCommandScheduleUpstreamNodesDependencyPeriod extends $dara.Model {
  /**
   * @remarks
   * Required when DependencyPeriod is provided. CURRENT_PERIOD indicates the current day. LAST_PERIOD indicates the previous day. LAST_N_PERIOD indicates the previous N days. LAST_24_HOUR indicates the 24 hours before the current scheduled run time. CURRENT_PERIOD cannot be selected for self-dependencies. The project root node uses CURRENT_PERIOD.
   * 
   * @example
   * CURRENT_PERIOD
   */
  dependencyPeriodType?: string;
  /**
   * @remarks
   * Required when DependencyPeriodType is LAST_N_PERIOD. Pass the offset in days. For example, 3 indicates an offset of 3 days backward. To align with the product console, we recommend passing an integer from 1 to 15. This parameter can be omitted for other types.
   * 
   * @example
   * 1
   */
  periodOffset?: number;
  static names(): { [key: string]: string } {
    return {
      dependencyPeriodType: 'DependencyPeriodType',
      periodOffset: 'PeriodOffset',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dependencyPeriodType: 'string',
      periodOffset: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateFactTableRequestCommandScheduleUpstreamNodes extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to manually supplement the output task. When this parameter is set to true and NodeId is missing, the source table name is retained and the upstream node must be verified. This parameter can be omitted when manually associating a node by a known NodeId.
   * 
   * @example
   * false
   */
  addManually?: boolean;
  /**
   * @remarks
   * Specifies whether the dependency is obtained through automatic parsing. Retain the original value when reusing results. This parameter can be omitted when manually specifying NodeId, and the default value is false. If NodeId is not provided, the default value is true.
   * 
   * @example
   * false
   */
  autoParse?: boolean;
  /**
   * @remarks
   * The business type of the node. SCRIPT indicates a script node, and LOGICAL_TABLE indicates a logical table node. This parameter can be omitted when manually specifying NodeId. If specified, it must match the actual type of the node.
   * 
   * @example
   * SCRIPT
   */
  bizType?: string;
  /**
   * @remarks
   * The array of upstream field names that the node depends on. This can be an empty array if the dependency is only on the table. When specified, field names cannot be blank.
   */
  dependFields?: string[];
  /**
   * @remarks
   * The scheduling period of the upstream instance that the node depends on. If omitted, it is populated based on the scheduling configuration. If specified, DependencyPeriodType must be provided. A manual self-dependency cannot point to the current period.
   */
  dependencyPeriod?: UpdateFactTableRequestCommandScheduleUpstreamNodesDependencyPeriod;
  /**
   * @remarks
   * The selection policy for upstream instances. ALL selects all instances. FIRST selects the first instance. LAST selects the last instance. NEAR selects the nearest instance that is not earlier than the downstream instance. NEAR_LAST selects the nearest instance that is not later than the downstream instance. Use LAST for the root node. This parameter can be omitted for other upstream nodes to use the default configurations.
   * 
   * @example
   * LAST
   */
  dependencyStrategy?: string;
  /**
   * @remarks
   * The trigger condition. Use ALL_SUCCESS (all successful) for logical table upstream nodes. For script upstream nodes that allow modifying the trigger condition, ALL_FAILED (all ultimately failed) or ALL_COMPLETED (all reached the desired state) are also available. If omitted, the default configurations are used.
   * 
   * @example
   * ALL_SUCCESS
   */
  edgeDependencyStrategy?: string;
  /**
   * @remarks
   * The array of current table field names affected by this dependency. When manually adding a dependency, omitting this parameter indicates that all non-partition fields of the current table are affected. Array elements cannot be blank strings.
   */
  effectFields?: string[];
  /**
   * @remarks
   * The string ID of the scheduling node. Specify this parameter when manually configuring an upstream node. You can use the parsed result or RootNode.NodeId. This parameter can be empty if the output task cannot be parsed. In this case, you must retain AddManually=true and a non-empty NodeOutputTableName.
   * 
   * @example
   * n_8189818084404887553
   */
  nodeId?: string;
  /**
   * @remarks
   * The name of the scheduling node, used for display and dependency troubleshooting. This parameter can be omitted for manual entry. You cannot use the node name to replace NodeId.
   * 
   * @example
   * virtual_root_node_8189818084404887552
   */
  nodeName?: string;
  /**
   * @remarks
   * The scheduling output name of the node. Retain this parameter when reusing parsed results. It can be omitted when manually associating a node by NodeId.
   * 
   * @example
   * virtual_root_node_8189818084404887552
   */
  nodeOutputName?: string;
  /**
   * @remarks
   * The name of the table generated by the node. For a logical table node, a single table must be identified in the format of database_name.table_name. Do not concatenate multiple tables with commas. This parameter is required when the node ID is not parsed.
   * 
   * @example
   * odps_vvp_dev.ods_payment
   */
  nodeOutputTableName?: string;
  /**
   * @remarks
   * The node type identifier provided by the scheduling system, which varies with the specific task type. When manually associating a node, you only need to pass NodeId. You do not need to specify the type.
   * 
   * @example
   * DATA_PROCESS
   */
  nodeType?: string;
  /**
   * @remarks
   * Specifies whether the node depends on the current table itself. When manually passing true, NodeId must be the output node of the current table, and CURRENT_PERIOD cannot be used. This parameter can be omitted for regular external dependencies.
   * 
   * @example
   * false
   */
  selfDepend?: boolean;
  /**
   * @remarks
   * Specifies whether the dependency is valid. If omitted during saving, the default value is true. If the parsing result is false, check the node first. You cannot fix a missing upstream node by simply modifying this flag.
   * 
   * @example
   * true
   */
  valid?: boolean;
  static names(): { [key: string]: string } {
    return {
      addManually: 'AddManually',
      autoParse: 'AutoParse',
      bizType: 'BizType',
      dependFields: 'DependFields',
      dependencyPeriod: 'DependencyPeriod',
      dependencyStrategy: 'DependencyStrategy',
      edgeDependencyStrategy: 'EdgeDependencyStrategy',
      effectFields: 'EffectFields',
      nodeId: 'NodeId',
      nodeName: 'NodeName',
      nodeOutputName: 'NodeOutputName',
      nodeOutputTableName: 'NodeOutputTableName',
      nodeType: 'NodeType',
      selfDepend: 'SelfDepend',
      valid: 'Valid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addManually: 'boolean',
      autoParse: 'boolean',
      bizType: 'string',
      dependFields: { 'type': 'array', 'itemType': 'string' },
      dependencyPeriod: UpdateFactTableRequestCommandScheduleUpstreamNodesDependencyPeriod,
      dependencyStrategy: 'string',
      edgeDependencyStrategy: 'string',
      effectFields: { 'type': 'array', 'itemType': 'string' },
      nodeId: 'string',
      nodeName: 'string',
      nodeOutputName: 'string',
      nodeOutputTableName: 'string',
      nodeType: 'string',
      selfDepend: 'boolean',
      valid: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.dependFields)) {
      $dara.Model.validateArray(this.dependFields);
    }
    if(this.dependencyPeriod && typeof (this.dependencyPeriod as any).validate === 'function') {
      (this.dependencyPeriod as any).validate();
    }
    if(Array.isArray(this.effectFields)) {
      $dara.Model.validateArray(this.effectFields);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateFactTableRequestCommandSchedule extends $dara.Model {
  /**
   * @remarks
   * Optional. The cron expression used to adjust the run time. It must be consistent with the existing data timeliness and project scheduling rules of the logical table. For example, to run a daily table at 02:00 every day, pass 0 0 2 * * ?. This parameter can be omitted when only adjusting the resource group or upstream dependencies.
   * 
   * @example
   * 0 0 0 * * ?
   */
  cronExpression?: string;
  /**
   * @remarks
   * Optional. The character string ID of the scheduling resource group. Use the ID of a resource group that the current project has permissions to use. If omitted, the existing configuration is retained.
   * 
   * @example
   * 10001
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * Optional. When saving a draft, omitting this parameter or passing null retains the existing dependencies. Passing an empty array clears all dependencies. Passing a non-empty array fully replaces the dependencies. You can use the Data.UpstreamNodes returned by ParseLogicalTableDependency, manually configure dependencies by NodeId, or merge manual configurations with parsed results. When submitting, at least one valid upstream node for the current period (DependencyPeriod.DependencyPeriodType=CURRENT_PERIOD) is required. Configuring only cross-period dependencies may cause submission to fail with the error code NONE_DEPENDENCY. If there is no business upstream node for the current period and Data.RootNode is available, you can add it to the array as a current-period dependency while retaining the required cross-period nodes. The project root node can only use CURRENT_PERIOD.
   */
  upstreamNodes?: UpdateFactTableRequestCommandScheduleUpstreamNodes[];
  static names(): { [key: string]: string } {
    return {
      cronExpression: 'CronExpression',
      resourceGroupId: 'ResourceGroupId',
      upstreamNodes: 'UpstreamNodes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cronExpression: 'string',
      resourceGroupId: 'string',
      upstreamNodes: { 'type': 'array', 'itemType': UpdateFactTableRequestCommandScheduleUpstreamNodes },
    };
  }

  validate() {
    if(Array.isArray(this.upstreamNodes)) {
      $dara.Model.validateArray(this.upstreamNodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateFactTableRequestCommandSourcesSourceTableFields extends $dara.Model {
  /**
   * @remarks
   * Required when passing source fields. Specify the actual column type, such as BIGINT. This describes the source column. For the target field type, specify Attributes[].DataType.
   * 
   * @example
   * BIGINT
   */
  dataType?: string;
  /**
   * @remarks
   * Required when passing source fields. Use the actual column name returned by the table or SQL statement, excluding the source alias.
   * 
   * @example
   * rpc_dim_id
   */
  fieldName?: string;
  /**
   * @remarks
   * Optional. Specifies whether the field is a source partition field. A value of true indicates a partition field. If omitted, the field is processed as a regular field. This flag applies only to source columns.
   * 
   * @example
   * false
   */
  isPartition?: boolean;
  static names(): { [key: string]: string } {
    return {
      dataType: 'DataType',
      fieldName: 'FieldName',
      isPartition: 'IsPartition',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataType: 'string',
      fieldName: 'string',
      isPartition: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateFactTableRequestCommandSources extends $dara.Model {
  /**
   * @remarks
   * Required for each source. The alias is case-insensitive and must be unique within the table, such as src. It is used for source references in FieldLogicFragment and Dependencies.
   * 
   * @example
   * src
   */
  aliasName?: string;
  /**
   * @remarks
   * Required when SourceTableType is CUSTOM_SQL. Pass an executable source query SQL statement. The output columns must match the field mapping. This parameter can be omitted when a table is directly referenced.
   * 
   * @example
   * SELECT CAST(1 AS BIGINT) AS rpc_id, CAST(1 AS BIGINT) AS rpc_dim_id, CAST(\"2026-12-19 00:00:00\" AS TIMESTAMP) AS rpc_time, CAST(10 AS BIGINT) AS rpc_amount
   */
  customSql?: string;
  /**
   * @remarks
   * Optional. The filter conditions for the source. If the source is a partitioned table, configure the necessary partition filters according to the project submission rules. This applies only to this specific source.
   * 
   * @example
   * ds = \"${bizdate}\"
   */
  filterClauses?: string;
  /**
   * @remarks
   * Required when SourceTableType is PHYSICAL_TABLE or LOGICAL_TABLE. Specify the full name of the source table, such as database_name.table_name. This parameter can be omitted when SourceTableType is CUSTOM_SQL.
   * 
   * @example
   * odps_vvp_dev.ods_payment
   */
  fullTableName?: string;
  /**
   * @remarks
   * Required for each source. Explicitly pass true or false. In a non-empty Sources array, exactly one primary source must exist, and the rest must be set to false.
   * 
   * @example
   * true
   */
  primary?: boolean;
  /**
   * @remarks
   * When a secondary source needs to reference a field from the primary source, specify the name of the referenced primary source field. This parameter can be omitted for the primary source.
   * 
   * @example
   * rpc_id
   */
  refMainSourceFieldName?: string;
  /**
   * @remarks
   * Optional. The field metadata of the current source. If specified, the fields are saved in the array order. Partition fields are numbered separately starting from 1 based on their order of appearance. Each item must include FieldName and DataType.
   */
  sourceTableFields?: UpdateFactTableRequestCommandSourcesSourceTableFields[];
  /**
   * @remarks
   * Required for each source. PHYSICAL_TABLE indicates a physical table, LOGICAL_TABLE indicates a logical table, and CUSTOM_SQL indicates custom SQL. For the first two types, specify FullTableName. For the last type, specify CustomSql.
   * 
   * @example
   * CUSTOM_SQL
   */
  sourceTableType?: string;
  static names(): { [key: string]: string } {
    return {
      aliasName: 'AliasName',
      customSql: 'CustomSql',
      filterClauses: 'FilterClauses',
      fullTableName: 'FullTableName',
      primary: 'Primary',
      refMainSourceFieldName: 'RefMainSourceFieldName',
      sourceTableFields: 'SourceTableFields',
      sourceTableType: 'SourceTableType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliasName: 'string',
      customSql: 'string',
      filterClauses: 'string',
      fullTableName: 'string',
      primary: 'boolean',
      refMainSourceFieldName: 'string',
      sourceTableFields: { 'type': 'array', 'itemType': UpdateFactTableRequestCommandSourcesSourceTableFields },
      sourceTableType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.sourceTableFields)) {
      $dara.Model.validateArray(this.sourceTableFields);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateFactTableRequestCommand extends $dara.Model {
  /**
   * @remarks
   * Optional. If omitted, the fields are retained. If specified, it must be a complete and non-empty list. Omitted common fields will be deleted. Retain the ID, name, and type of system partitions. Non-partition and partition fields are numbered starting from 1 based on their relative order in the array. A fact table can have at most one primary key.
   */
  attributes?: UpdateFactTableRequestCommandAttributes[];
  /**
   * @remarks
   * Optional. The business meaning. If omitted, the current description is retained. You can pass an empty string to clear it. Maximum length: 1,000 characters.
   * 
   * @example
   * c21c3ac0a edit f
   */
  description?: string;
  /**
   * @remarks
   * Optional. The new Chinese name. If you only modify the Chinese name, you must still retain other required parameters. Maximum length: 128 characters.
   * 
   * @example
   * 联调c21c3ac0af
   */
  displayName?: string;
  /**
   * @remarks
   * Optional. Updates the existing scheduling configuration as needed. Omitted sub-fields retain their original values.
   */
  schedule?: UpdateFactTableRequestCommandSchedule;
  /**
   * @remarks
   * Optional. If omitted, the existing value is retained. If provided, it fully replaces the existing value. An empty array clears all sources, and you must also clear source references in fields. If the array is not empty, each item must specify Primary, and exactly one item must be set to true.
   */
  sources?: UpdateFactTableRequestCommandSources[];
  static names(): { [key: string]: string } {
    return {
      attributes: 'Attributes',
      description: 'Description',
      displayName: 'DisplayName',
      schedule: 'Schedule',
      sources: 'Sources',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributes: { 'type': 'array', 'itemType': UpdateFactTableRequestCommandAttributes },
      description: 'string',
      displayName: 'string',
      schedule: UpdateFactTableRequestCommandSchedule,
      sources: { 'type': 'array', 'itemType': UpdateFactTableRequestCommandSources },
    };
  }

  validate() {
    if(Array.isArray(this.attributes)) {
      $dara.Model.validateArray(this.attributes);
    }
    if(this.schedule && typeof (this.schedule as any).validate === 'function') {
      (this.schedule as any).validate();
    }
    if(Array.isArray(this.sources)) {
      $dara.Model.validateArray(this.sources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateFactTableRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The command passed as a JSON object. Specify at least one item to be modified. Unspecified fields retain their original values. The following example replaces all upstream dependencies. Example: {"Schedule":{"UpstreamNodes":[{"NodeId":"node_123"}]}}. Replace the IDs, names, and expressions in the example with actual values.
   * 
   * This parameter is required.
   */
  command?: UpdateFactTableRequestCommand;
  /**
   * @remarks
   * Required. The model ID of the fact table. You can obtain this value from the CreateFactTable operation or the FACT row in the response of the ListLogicalTables operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 223390
   */
  modelId?: number;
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
   * Required. The positive integer ID of the target project. In Basic mode, operations are performed in the production environment. In Standard mode, operations are performed in the development environment. You do not need to specify the Env parameter.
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
      modelId: 'ModelId',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      command: UpdateFactTableRequestCommand,
      modelId: 'number',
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

