// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCollaborationGroupBusinessScopeOptionsResponseBodyAttributeOptionsAttributes extends $dara.Model {
  /**
   * @remarks
   * The reason why the attribute cannot be selected. The value is null if the attribute is readable.
   * 
   * @example
   * NO_READ_PERMISSION
   */
  disabledReason?: string;
  /**
   * @remarks
   * The display name of the attribute.
   * 
   * @example
   * Name
   */
  displayName?: string;
  /**
   * @remarks
   * The technical name of the attribute.
   * 
   * @example
   * name
   */
  name?: string;
  /**
   * @remarks
   * Specifies whether the current administrator has read permissions on the attribute.
   * 
   * @example
   * true
   */
  readable?: boolean;
  static names(): { [key: string]: string } {
    return {
      disabledReason: 'disabledReason',
      displayName: 'displayName',
      name: 'name',
      readable: 'readable',
    };
  }

  static types(): { [key: string]: any } {
    return {
      disabledReason: 'string',
      displayName: 'string',
      name: 'string',
      readable: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCollaborationGroupBusinessScopeOptionsResponseBodyAttributeOptions extends $dara.Model {
  /**
   * @remarks
   * The attribute candidates for the target.
   * 
   * @example
   * [{"disabledReason":null,"displayName":"Name","name":"name","readable":true}]
   */
  attributes?: GetCollaborationGroupBusinessScopeOptionsResponseBodyAttributeOptionsAttributes[];
  /**
   * @remarks
   * The number of attributes for which you do not have read permissions.
   * 
   * @example
   * 0
   */
  forbiddenCount?: number;
  /**
   * @remarks
   * The default selected attributes. If a configuration is saved, this is the whitelist. If no configuration is saved, this includes all readable attributes.
   * 
   * @example
   * ["name","stage"]
   */
  selectedAttributeNames?: string[];
  /**
   * @remarks
   * The number of selected attributes.
   * 
   * @example
   * 1
   */
  selectedCount?: number;
  /**
   * @remarks
   * The display name of the target.
   * 
   * @example
   * Opportunity
   */
  targetDisplayName?: string;
  /**
   * @remarks
   * The target type. Valid values: object_type and analysis.
   * 
   * @example
   * object_type
   */
  targetKind?: string;
  /**
   * @remarks
   * The technical name of the target.
   * 
   * @example
   * opportunity
   */
  targetName?: string;
  /**
   * @remarks
   * The total number of attributes.
   * 
   * @example
   * 10
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      attributes: 'attributes',
      forbiddenCount: 'forbiddenCount',
      selectedAttributeNames: 'selectedAttributeNames',
      selectedCount: 'selectedCount',
      targetDisplayName: 'targetDisplayName',
      targetKind: 'targetKind',
      targetName: 'targetName',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributes: { 'type': 'array', 'itemType': GetCollaborationGroupBusinessScopeOptionsResponseBodyAttributeOptionsAttributes },
      forbiddenCount: 'number',
      selectedAttributeNames: { 'type': 'array', 'itemType': 'string' },
      selectedCount: 'number',
      targetDisplayName: 'string',
      targetKind: 'string',
      targetName: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.attributes)) {
      $dara.Model.validateArray(this.attributes);
    }
    if(Array.isArray(this.selectedAttributeNames)) {
      $dara.Model.validateArray(this.selectedAttributeNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCollaborationGroupBusinessScopeOptionsResponseBodyDirectAnalysisViews extends $dara.Model {
  /**
   * @remarks
   * The technical name of the analysis view.
   * 
   * @example
   * opportunity_summary
   */
  analysisName?: string;
  /**
   * @remarks
   * The display name of the analysis view.
   * 
   * @example
   * Opportunity Summary
   */
  displayName?: string;
  /**
   * @remarks
   * The technical name path of the relation from the core object to the analysis view.
   * 
   * @example
   * ["summarized_by"]
   */
  relationPath?: string[];
  static names(): { [key: string]: string } {
    return {
      analysisName: 'analysisName',
      displayName: 'displayName',
      relationPath: 'relationPath',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analysisName: 'string',
      displayName: 'string',
      relationPath: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.relationPath)) {
      $dara.Model.validateArray(this.relationPath);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCollaborationGroupBusinessScopeOptionsResponseBodyDirectRelations extends $dara.Model {
  /**
   * @remarks
   * The display name of the relation.
   * 
   * @example
   * Associated Customer
   */
  displayName?: string;
  /**
   * @remarks
   * The technical name path of the one-hop relation starting from the core object.
   * 
   * @example
   * ["belongs_to"]
   */
  relationPath?: string[];
  /**
   * @remarks
   * The technical name of the related object type.
   * 
   * @example
   * account
   */
  targetObjectType?: string;
  static names(): { [key: string]: string } {
    return {
      displayName: 'displayName',
      relationPath: 'relationPath',
      targetObjectType: 'targetObjectType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      displayName: 'string',
      relationPath: { 'type': 'array', 'itemType': 'string' },
      targetObjectType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.relationPath)) {
      $dara.Model.validateArray(this.relationPath);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCollaborationGroupBusinessScopeOptionsResponseBodyGraphs extends $dara.Model {
  /**
   * @remarks
   * The display name of the graph.
   * 
   * @example
   * Sales Graph
   */
  displayName?: string;
  /**
   * @remarks
   * The technical name of the graph.
   * 
   * @example
   * sales_graph
   */
  graphName?: string;
  static names(): { [key: string]: string } {
    return {
      displayName: 'displayName',
      graphName: 'graphName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      displayName: 'string',
      graphName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCollaborationGroupBusinessScopeOptionsResponseBodyIndirectRelations extends $dara.Model {
  /**
   * @remarks
   * The display name of the relation.
   * 
   * @example
   * Customer Manager
   */
  displayName?: string;
  /**
   * @remarks
   * The technical name path of the two-hop relation starting from the core object.
   * 
   * @example
   * ["belongs_to","managed_by"]
   */
  relationPath?: string[];
  /**
   * @remarks
   * The technical name of the related object type.
   * 
   * @example
   * customer
   */
  targetObjectType?: string;
  /**
   * @remarks
   * The selected direct relation object type that the two-hop path passes through.
   * 
   * @example
   * account
   */
  viaObjectType?: string;
  static names(): { [key: string]: string } {
    return {
      displayName: 'displayName',
      relationPath: 'relationPath',
      targetObjectType: 'targetObjectType',
      viaObjectType: 'viaObjectType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      displayName: 'string',
      relationPath: { 'type': 'array', 'itemType': 'string' },
      targetObjectType: 'string',
      viaObjectType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.relationPath)) {
      $dara.Model.validateArray(this.relationPath);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCollaborationGroupBusinessScopeOptionsResponseBodyObjectTypes extends $dara.Model {
  /**
   * @remarks
   * The prompt when all data cannot be selected. The value is null if all data can be selected.
   * 
   * @example
   * You do not have permissions on all data of this object type
   */
  allDisabledReason?: string;
  /**
   * @remarks
   * Specifies whether you have permissions on all data of the object type.
   * 
   * @example
   * true
   */
  canSelectAll?: boolean;
  /**
   * @remarks
   * The display name of the object type.
   * 
   * @example
   * Opportunity
   */
  displayName?: string;
  /**
   * @remarks
   * The technical name of the object type.
   * 
   * @example
   * opportunity
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      allDisabledReason: 'allDisabledReason',
      canSelectAll: 'canSelectAll',
      displayName: 'displayName',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allDisabledReason: 'string',
      canSelectAll: 'boolean',
      displayName: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCollaborationGroupBusinessScopeOptionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The attribute candidates for the core object, selected direct relations, two-hop relations, and analysis views.
   * 
   * @example
   * [{"attributes":[{"disabledReason":null,"displayName":"Name","name":"name","readable":true}],"forbiddenCount":0,"selectedAttributeNames":["name"],"selectedCount":1,"targetDisplayName":"Opportunity","targetKind":"object_type","targetName":"opportunity","totalCount":10}]
   */
  attributeOptions?: GetCollaborationGroupBusinessScopeOptionsResponseBodyAttributeOptions[];
  /**
   * @remarks
   * The business execution status code. The value is 200 if the call is successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The analysis view candidates directly related to the core object.
   * 
   * @example
   * [{"analysisName":"opportunity_summary","displayName":"Opportunity Summary","relationPath":["summarized_by"]}]
   */
  directAnalysisViews?: GetCollaborationGroupBusinessScopeOptionsResponseBodyDirectAnalysisViews[];
  /**
   * @remarks
   * The one-level direct relation candidates of the core object.
   * 
   * @example
   * [{"displayName":"Associated Customer","relationPath":["belongs_to"],"targetObjectType":"account"}]
   */
  directRelations?: GetCollaborationGroupBusinessScopeOptionsResponseBodyDirectRelations[];
  /**
   * @remarks
   * The graphs that can be configured by the current administrator.
   * 
   * @example
   * [{"displayName":"Sales Graph","graphName":"sales_graph"}]
   */
  graphs?: GetCollaborationGroupBusinessScopeOptionsResponseBodyGraphs[];
  /**
   * @remarks
   * The two-hop candidates of the selected direct relations that can be further expanded.
   * 
   * @example
   * [{"displayName":"Customer Manager","relationPath":["belongs_to","managed_by"],"targetObjectType":"customer","viaObjectType":"account"}]
   */
  indirectRelations?: GetCollaborationGroupBusinessScopeOptionsResponseBodyIndirectRelations[];
  /**
   * @remarks
   * The business result description. It contains the error message if the call fails.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The candidates that can be used as core object types.
   * 
   * @example
   * [{"allDisabledReason":null,"canSelectAll":true,"displayName":"Opportunity","name":"opportunity"}]
   */
  objectTypes?: GetCollaborationGroupBusinessScopeOptionsResponseBodyObjectTypes[];
  /**
   * @remarks
   * The tracking ID of the request.
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      attributeOptions: 'attributeOptions',
      code: 'code',
      directAnalysisViews: 'directAnalysisViews',
      directRelations: 'directRelations',
      graphs: 'graphs',
      indirectRelations: 'indirectRelations',
      message: 'message',
      objectTypes: 'objectTypes',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributeOptions: { 'type': 'array', 'itemType': GetCollaborationGroupBusinessScopeOptionsResponseBodyAttributeOptions },
      code: 'string',
      directAnalysisViews: { 'type': 'array', 'itemType': GetCollaborationGroupBusinessScopeOptionsResponseBodyDirectAnalysisViews },
      directRelations: { 'type': 'array', 'itemType': GetCollaborationGroupBusinessScopeOptionsResponseBodyDirectRelations },
      graphs: { 'type': 'array', 'itemType': GetCollaborationGroupBusinessScopeOptionsResponseBodyGraphs },
      indirectRelations: { 'type': 'array', 'itemType': GetCollaborationGroupBusinessScopeOptionsResponseBodyIndirectRelations },
      message: 'string',
      objectTypes: { 'type': 'array', 'itemType': GetCollaborationGroupBusinessScopeOptionsResponseBodyObjectTypes },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.attributeOptions)) {
      $dara.Model.validateArray(this.attributeOptions);
    }
    if(Array.isArray(this.directAnalysisViews)) {
      $dara.Model.validateArray(this.directAnalysisViews);
    }
    if(Array.isArray(this.directRelations)) {
      $dara.Model.validateArray(this.directRelations);
    }
    if(Array.isArray(this.graphs)) {
      $dara.Model.validateArray(this.graphs);
    }
    if(Array.isArray(this.indirectRelations)) {
      $dara.Model.validateArray(this.indirectRelations);
    }
    if(Array.isArray(this.objectTypes)) {
      $dara.Model.validateArray(this.objectTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

