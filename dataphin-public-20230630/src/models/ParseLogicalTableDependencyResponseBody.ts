// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ParseLogicalTableDependencyResponseBodyDataRootNodeDependencyPeriod extends $dara.Model {
  /**
   * @remarks
   * The dependency period type of the root node. The value is fixed to CURRENT_PERIOD.
   * 
   * @example
   * CURRENT_PERIOD
   */
  dependencyPeriodType?: string;
  /**
   * @remarks
   * The period offset of the root node. The root node does not use an offset. You do not need to specify this parameter.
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

export class ParseLogicalTableDependencyResponseBodyDataRootNode extends $dara.Model {
  /**
   * @remarks
   * Fixed to false. To add a root dependency, place the entire RootNode into the upstream array.
   * 
   * @example
   * false
   */
  addManually?: boolean;
  /**
   * @remarks
   * Fixed to false. The root node is added by the caller as needed.
   * 
   * @example
   * false
   */
  autoParse?: boolean;
  /**
   * @remarks
   * The business type of the root node. The root node is provided by the scheduling system. Retain the returned business type. You do not need to select it.
   * 
   * @example
   * SCRIPT
   */
  bizType?: string;
  /**
   * @remarks
   * The dependent fields of the root node. You do not need to specify source fields for the root node. Retain the returned value.
   */
  dependFields?: string[];
  /**
   * @remarks
   * The dependency period of the root node. The root node depends on the current period. Use the returned object directly.
   */
  dependencyPeriod?: ParseLogicalTableDependencyResponseBodyDataRootNodeDependencyPeriod;
  /**
   * @remarks
   * The dependency strategy of the root node. The value is fixed to LAST, which indicates the last instance.
   * 
   * @example
   * LAST
   */
  dependencyStrategy?: string;
  /**
   * @remarks
   * The edge dependency strategy of the root node. The value is fixed to ALL_SUCCESS.
   * 
   * @example
   * ALL_SUCCESS
   */
  edgeDependencyStrategy?: string;
  /**
   * @remarks
   * The affected fields of the root node. When adding a root node, this parameter applies to all non-partition fields of the current table by default.
   */
  effectFields?: string[];
  /**
   * @remarks
   * The ID of the root node available for the current project. Retain the original value when adding a root node.
   * 
   * @example
   * n_8189818084404887553
   */
  nodeId?: string;
  /**
   * @remarks
   * The display name of the root node.
   * 
   * @example
   * virtual_root_node_8189818084404887552
   */
  nodeName?: string;
  /**
   * @remarks
   * The scheduling output name of the root node. Retain the original value when adding a root node.
   * 
   * @example
   * virtual_root_node_8189818084404887552
   */
  nodeOutputName?: string;
  /**
   * @remarks
   * The output table name of the root node. The root node does not correspond to a source table. This parameter is empty.
   * 
   * @example
   * t_test
   */
  nodeOutputTableName?: string;
  /**
   * @remarks
   * The scheduling node type identifier of the root node. Retain the returned value.
   * 
   * @example
   * DATA_PROCESS
   */
  nodeType?: string;
  /**
   * @remarks
   * Fixed to false. The root node is not the table itself.
   * 
   * @example
   * false
   */
  selfDepend?: boolean;
  /**
   * @remarks
   * True when a root node is returned. The RootNode is empty when no available root node exists.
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
      dependencyPeriod: ParseLogicalTableDependencyResponseBodyDataRootNodeDependencyPeriod,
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

export class ParseLogicalTableDependencyResponseBodyDataUpstreamNodesDependencyPeriod extends $dara.Model {
  /**
   * @remarks
   * The time range of the dependency. Valid values:
   * - CURRENT_PERIOD: current day.
   * - LAST_PERIOD: previous day.
   * - LAST_N_PERIOD: previous N days.
   * - LAST_24_HOUR: 24 hours before the scheduled run.
   * Save the configuration based on the returned value.
   * 
   * @example
   * CURRENT_PERIOD
   */
  dependencyPeriodType?: string;
  /**
   * @remarks
   * The number of days to offset backward. This parameter is only used when DependencyPeriodType is set to LAST_N_PERIOD.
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

export class ParseLogicalTableDependencyResponseBodyDataUpstreamNodes extends $dara.Model {
  /**
   * @remarks
   * Indicates whether you need to manually add the output task. If this parameter is set to true and NodeId is missing, retain the source table name and verify the upstream node. This parameter can be omitted when manually associating a node by a known NodeId.
   * 
   * @example
   * false
   */
  addManually?: boolean;
  /**
   * @remarks
   * Indicates whether the dependency is obtained from automatic parsing. Retain the original value when reusing the result. This parameter can be omitted when manually specifying NodeId, and the default value is false. If NodeId is not specified, the default value is true.
   * 
   * @example
   * true
   */
  autoParse?: boolean;
  /**
   * @remarks
   * The business type of the node. Valid values:
   * - SCRIPT: script node.
   * - LOGICAL_TABLE: logical table node.
   * This parameter can be omitted when you manually specify NodeId. If you specify this parameter, the value must match the actual type of the node.
   * 
   * @example
   * LOGICAL_TABLE
   */
  bizType?: string;
  /**
   * @remarks
   * The array of upstream field names that the current node depends on. This parameter can be an empty array if the dependency is only on the table. When you specify this parameter, the field names cannot be blank.
   */
  dependFields?: string[];
  /**
   * @remarks
   * The scheduling period of the upstream instance that the current node depends on. If this parameter is omitted, the value is populated based on the scheduling configuration. If you specify this parameter, you must specify DependencyPeriodType. A manual self-dependency cannot point to the current period.
   */
  dependencyPeriod?: ParseLogicalTableDependencyResponseBodyDataUpstreamNodesDependencyPeriod;
  /**
   * @remarks
   * The instance selection strategy for automatic parsing. Valid values:
   * - ALL: all instances.
   * - FIRST: first instance.
   * - LAST: last instance.
   * - NEAR: nearest instance that is not earlier than the downstream instance.
   * - NEAR_LAST: nearest instance that is not later than the downstream instance.
   * Retain the returned value when saving.
   * 
   * @example
   * LAST
   */
  dependencyStrategy?: string;
  /**
   * @remarks
   * The edge dependency strategy. By default, ALL_SUCCESS is returned when automatic parsing matches a node. This parameter can be empty if no scheduling configuration is parsed.
   * 
   * @example
   * ALL_SUCCESS
   */
  edgeDependencyStrategy?: string;
  /**
   * @remarks
   * The array of current table field names affected by this dependency. If this parameter is omitted when manually adding a dependency, all non-partition fields of the current table are affected. The array elements cannot be blank strings.
   */
  effectFields?: string[];
  /**
   * @remarks
   * The string ID of the scheduling node. Specify this parameter when manually adding an upstream node. You can use the parsing result or RootNode.NodeId. This parameter can be empty if the output node cannot be parsed. In this case, you must set AddManually to true and specify a non-empty NodeOutputTableName.
   * 
   * @example
   * n_8643256061233201154
   */
  nodeId?: string;
  /**
   * @remarks
   * The name of the scheduling node, which is used for display and dependency troubleshooting. This parameter can be omitted for manual entry. Do not use the node name instead of NodeId.
   * 
   * @example
   * fct_c21c3ac0af
   */
  nodeName?: string;
  /**
   * @remarks
   * The scheduling output name of the node. Retain this value when reusing the parsing result. This parameter can be omitted when manually associating a node by NodeId.
   * 
   * @example
   * ld_odps_vvp.fct_c21c3ac0af
   */
  nodeOutputName?: string;
  /**
   * @remarks
   * The name of the table generated by the node. For a logical table node, this parameter must specify a single table in the format of Database name.Table name. Do not concatenate multiple tables with commas. This parameter is required if the node ID is not parsed.
   * 
   * @example
   * ld_odps_vvp.fct_c21c3ac0af
   */
  nodeOutputTableName?: string;
  /**
   * @remarks
   * The node type identifier provided by the scheduling system, which varies based on the specific task type. When manually associating a node, you only need to pass NodeId. You do not need to specify the type.
   * 
   * @example
   * BBOX_LOGIC_TABLE_NODE
   */
  nodeType?: string;
  /**
   * @remarks
   * Indicates whether the node depends on the current table itself. If you manually set this parameter to true, NodeId must be the output node of the current table, and CURRENT_PERIOD cannot be used. This parameter can be omitted for common external dependencies.
   * 
   * @example
   * false
   */
  selfDepend?: boolean;
  /**
   * @remarks
   * Indicates whether the dependency is valid. If this parameter is omitted during saving, the default value is true. If the parsing result is false, check the node first. You cannot fix a missing upstream dependency by only modifying this flag.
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
      dependencyPeriod: ParseLogicalTableDependencyResponseBodyDataUpstreamNodesDependencyPeriod,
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

export class ParseLogicalTableDependencyResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The root node object of the current project. This parameter can be empty. If you need to add a root node, place this object in an array and pass it to Command.Schedule.UpstreamNodes. Do not pass a single object directly.
   */
  rootNode?: ParseLogicalTableDependencyResponseBodyDataRootNode;
  /**
   * @remarks
   * The array of upstream dependencies obtained from parsing. The root node is not automatically added. After confirmation, pass the entire array to Command.Schedule.UpstreamNodes. Passing an empty array directly clears existing dependencies.
   */
  upstreamNodes?: ParseLogicalTableDependencyResponseBodyDataUpstreamNodes[];
  static names(): { [key: string]: string } {
    return {
      rootNode: 'RootNode',
      upstreamNodes: 'UpstreamNodes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      rootNode: ParseLogicalTableDependencyResponseBodyDataRootNode,
      upstreamNodes: { 'type': 'array', 'itemType': ParseLogicalTableDependencyResponseBodyDataUpstreamNodes },
    };
  }

  validate() {
    if(this.rootNode && typeof (this.rootNode as any).validate === 'function') {
      (this.rootNode as any).validate();
    }
    if(Array.isArray(this.upstreamNodes)) {
      $dara.Model.validateArray(this.upstreamNodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ParseLogicalTableDependencyResponseBody extends $dara.Model {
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
   * The parsing result and optional root node of the current working version. This data is not written to the scheduling configuration.
   */
  data?: ParseLogicalTableDependencyResponseBodyData;
  /**
   * @remarks
   * The HTTP status code of the current request. The business success depends on Success and the specific operation result.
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
      data: ParseLogicalTableDependencyResponseBodyData,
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

