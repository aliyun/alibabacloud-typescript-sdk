// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCollaborationGroupResponseBodyBusinessScopeDirectAnalysisViews extends $dara.Model {
  /**
   * @remarks
   * The technical name of the directly associated analysis view.
   * 
   * @example
   * opportunity_summary
   */
  analysisName?: string;
  /**
   * @remarks
   * The technical names of the attributes that are allowed to be accessed in this analysis view.
   * 
   * @example
   * ["name"]
   */
  attributeNames?: string[];
  /**
   * @remarks
   * The technical name of the one-hop relationship from the core object to the analysis view.
   * 
   * @example
   * ["summarized_by"]
   */
  relationPath?: string[];
  static names(): { [key: string]: string } {
    return {
      analysisName: 'analysisName',
      attributeNames: 'attributeNames',
      relationPath: 'relationPath',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analysisName: 'string',
      attributeNames: { 'type': 'array', 'itemType': 'string' },
      relationPath: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.attributeNames)) {
      $dara.Model.validateArray(this.attributeNames);
    }
    if(Array.isArray(this.relationPath)) {
      $dara.Model.validateArray(this.relationPath);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCollaborationGroupResponseBodyBusinessScopeDirectRelations extends $dara.Model {
  /**
   * @remarks
   * The technical names of the attributes that are allowed to be accessed for this target.
   * 
   * @example
   * ["name"]
   */
  attributeNames?: string[];
  /**
   * @remarks
   * The technical name of the one-hop relationship starting from the core object.
   * 
   * @example
   * ["belongs_to"]
   */
  relationPath?: string[];
  /**
   * @remarks
   * The technical name of the directly associated object type.
   * 
   * @example
   * customer
   */
  targetObjectType?: string;
  static names(): { [key: string]: string } {
    return {
      attributeNames: 'attributeNames',
      relationPath: 'relationPath',
      targetObjectType: 'targetObjectType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributeNames: { 'type': 'array', 'itemType': 'string' },
      relationPath: { 'type': 'array', 'itemType': 'string' },
      targetObjectType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.attributeNames)) {
      $dara.Model.validateArray(this.attributeNames);
    }
    if(Array.isArray(this.relationPath)) {
      $dara.Model.validateArray(this.relationPath);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCollaborationGroupResponseBodyBusinessScopeIndirectRelations extends $dara.Model {
  /**
   * @remarks
   * The technical names of the attributes that are allowed to be accessed for this target.
   * 
   * @example
   * ["name"]
   */
  attributeNames?: string[];
  /**
   * @remarks
   * The technical name of the two-hop relationship starting from the core object and passing through an intermediate object.
   * 
   * @example
   * ["belongs_to","managed_by"]
   */
  relationPath?: string[];
  /**
   * @remarks
   * The technical name of the indirectly associated object type.
   * 
   * @example
   * customer
   */
  targetObjectType?: string;
  /**
   * @remarks
   * The technical name of the intermediate object type that has been selected for direct association.
   * 
   * @example
   * account
   */
  viaObjectType?: string;
  static names(): { [key: string]: string } {
    return {
      attributeNames: 'attributeNames',
      relationPath: 'relationPath',
      targetObjectType: 'targetObjectType',
      viaObjectType: 'viaObjectType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributeNames: { 'type': 'array', 'itemType': 'string' },
      relationPath: { 'type': 'array', 'itemType': 'string' },
      targetObjectType: 'string',
      viaObjectType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.attributeNames)) {
      $dara.Model.validateArray(this.attributeNames);
    }
    if(Array.isArray(this.relationPath)) {
      $dara.Model.validateArray(this.relationPath);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCollaborationGroupResponseBodyBusinessScope extends $dara.Model {
  /**
   * @remarks
   * The whitelist of technical names for the attributes of the core object.
   * 
   * @example
   * ["name","stage"]
   */
  coreAttributeNames?: string[];
  /**
   * @remarks
   * In SPECIFIED mode, pass 1 to 200 distinct core object IDs. In ALL mode, pass an empty array or omit this parameter.
   * 
   * @example
   * ["opp_1001"]
   */
  coreObjectIds?: string[];
  /**
   * @remarks
   * The technical name of the core object type for the business scope.
   * 
   * @example
   * opportunity
   */
  coreObjectType?: string;
  /**
   * @remarks
   * The directly associated analysis views. If omitted, it is treated as an empty list.
   * 
   * @example
   * [{"analysisName":"opportunity_summary","relationPath":["summarized_by"],"attributeNames":["name"]}]
   */
  directAnalysisViews?: GetCollaborationGroupResponseBodyBusinessScopeDirectAnalysisViews[];
  /**
   * @remarks
   * The direct association configuration. If omitted, it is treated as an empty list.
   * 
   * @example
   * [{"targetObjectType":"account","relationPath":["belongs_to"],"attributeNames":["name"]}]
   */
  directRelations?: GetCollaborationGroupResponseBodyBusinessScopeDirectRelations[];
  /**
   * @remarks
   * The technical name of the published semantic graph.
   * 
   * @example
   * sales_graph
   */
  graphName?: string;
  /**
   * @remarks
   * The indirect association configuration. If omitted, it is treated as an empty list.
   * 
   * @example
   * [{"targetObjectType":"customer","viaObjectType":"account","relationPath":["belongs_to","managed_by"],"attributeNames":["name"]}]
   */
  indirectRelations?: GetCollaborationGroupResponseBodyBusinessScopeIndirectRelations[];
  /**
   * @remarks
   * Indicates whether the scope can be fully read back. This can be used to construct a full save request.
   * 
   * @example
   * true
   */
  isComplete?: boolean;
  /**
   * @remarks
   * The permission mapping status of the current configuration.
   * 
   * @example
   * MAPPED
   */
  mappingStatus?: string;
  /**
   * @remarks
   * The scope mode. SPECIFIED indicates specified objects, and ALL indicates dynamically selecting all objects.
   * 
   * @example
   * SPECIFIED
   */
  scopeMode?: string;
  static names(): { [key: string]: string } {
    return {
      coreAttributeNames: 'coreAttributeNames',
      coreObjectIds: 'coreObjectIds',
      coreObjectType: 'coreObjectType',
      directAnalysisViews: 'directAnalysisViews',
      directRelations: 'directRelations',
      graphName: 'graphName',
      indirectRelations: 'indirectRelations',
      isComplete: 'isComplete',
      mappingStatus: 'mappingStatus',
      scopeMode: 'scopeMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      coreAttributeNames: { 'type': 'array', 'itemType': 'string' },
      coreObjectIds: { 'type': 'array', 'itemType': 'string' },
      coreObjectType: 'string',
      directAnalysisViews: { 'type': 'array', 'itemType': GetCollaborationGroupResponseBodyBusinessScopeDirectAnalysisViews },
      directRelations: { 'type': 'array', 'itemType': GetCollaborationGroupResponseBodyBusinessScopeDirectRelations },
      graphName: 'string',
      indirectRelations: { 'type': 'array', 'itemType': GetCollaborationGroupResponseBodyBusinessScopeIndirectRelations },
      isComplete: 'boolean',
      mappingStatus: 'string',
      scopeMode: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.coreAttributeNames)) {
      $dara.Model.validateArray(this.coreAttributeNames);
    }
    if(Array.isArray(this.coreObjectIds)) {
      $dara.Model.validateArray(this.coreObjectIds);
    }
    if(Array.isArray(this.directAnalysisViews)) {
      $dara.Model.validateArray(this.directAnalysisViews);
    }
    if(Array.isArray(this.directRelations)) {
      $dara.Model.validateArray(this.directRelations);
    }
    if(Array.isArray(this.indirectRelations)) {
      $dara.Model.validateArray(this.indirectRelations);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCollaborationGroupResponseBody extends $dara.Model {
  /**
   * @remarks
   * The complete list of technical names of digital workers in the current workspace.
   * 
   * @example
   * ["sales_assistant"]
   */
  agentNames?: string[];
  /**
   * @remarks
   * The visible business scope configuration. This value is null if the scope is not configured.
   * 
   * @example
   * {"graphName":"sales_graph","coreObjectType":"opportunity","scopeMode":"SPECIFIED","coreObjectIds":["opp_1001"],"coreAttributeNames":["name","stage"],"directRelations":[{"targetObjectType":"account","relationPath":["belongs_to"],"attributeNames":["name"]}],"indirectRelations":[{"targetObjectType":"customer","viaObjectType":"account","relationPath":["belongs_to","managed_by"],"attributeNames":["name"]}],"directAnalysisViews":[{"analysisName":"opportunity_summary","relationPath":["summarized_by"],"attributeNames":["name"]}],"mappingStatus":"MAPPED","isComplete":true}
   */
  businessScope?: GetCollaborationGroupResponseBodyBusinessScope;
  /**
   * @remarks
   * The business status code. A string value of 200 is returned upon success. For failures, use the error code to identify the cause.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The ID of the collaboration workspace, such as cg_123456.
   * 
   * @example
   * cg_123456
   */
  collaborationGroupId?: string;
  /**
   * @remarks
   * The goal of the current workspace. This value is empty if the goal is not set.
   * 
   * @example
   * Follow up on key opportunities weekly
   */
  goal?: string;
  /**
   * @remarks
   * The description of the business execution result. In case of failure, it includes a description to help the caller locate the cause.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The name of the current workspace.
   * 
   * @example
   * Sales collaboration workspace
   */
  name?: string;
  /**
   * @remarks
   * The tracking ID of the request, which is used to troubleshoot call issues.
   * 
   * @example
   * 01900000-0000-7000-8000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * The current version of the scope configuration. The value is 0 if the scope is not configured.
   * 
   * @example
   * 1
   */
  scopeVersion?: number;
  /**
   * @remarks
   * The optimistic lock version of the workspace main table.
   * 
   * @example
   * 2
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      agentNames: 'agentNames',
      businessScope: 'businessScope',
      code: 'code',
      collaborationGroupId: 'collaborationGroupId',
      goal: 'goal',
      message: 'message',
      name: 'name',
      requestId: 'requestId',
      scopeVersion: 'scopeVersion',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentNames: { 'type': 'array', 'itemType': 'string' },
      businessScope: GetCollaborationGroupResponseBodyBusinessScope,
      code: 'string',
      collaborationGroupId: 'string',
      goal: 'string',
      message: 'string',
      name: 'string',
      requestId: 'string',
      scopeVersion: 'number',
      version: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.agentNames)) {
      $dara.Model.validateArray(this.agentNames);
    }
    if(this.businessScope && typeof (this.businessScope as any).validate === 'function') {
      (this.businessScope as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

