// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetCollaborationGroupBusinessScopeRequestDirectAnalysisViews extends $dara.Model {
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
   * This parameter is required.
   * 
   * @example
   * ["name"]
   */
  attributeNames?: string[];
  /**
   * @remarks
   * The technical name of the one-hop relation path from the core object to the analysis view.
   * 
   * This parameter is required.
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

export class SetCollaborationGroupBusinessScopeRequestDirectRelations extends $dara.Model {
  /**
   * @remarks
   * The technical names of the attributes that are allowed to be accessed for this target.
   * 
   * This parameter is required.
   * 
   * @example
   * ["name"]
   */
  attributeNames?: string[];
  /**
   * @remarks
   * The technical name of the one-hop relation starting from the core object.
   * 
   * This parameter is required.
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

export class SetCollaborationGroupBusinessScopeRequestIndirectRelations extends $dara.Model {
  /**
   * @remarks
   * The technical names of the attributes that are allowed to be accessed for this target.
   * 
   * This parameter is required.
   * 
   * @example
   * ["name"]
   */
  attributeNames?: string[];
  /**
   * @remarks
   * The technical name of the two-hop relation starting from the core object and passing through an intermediate object.
   * 
   * This parameter is required.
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
   * The technical name of the intermediate object type that is selected for direct association.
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

export class SetCollaborationGroupBusinessScopeRequest extends $dara.Model {
  /**
   * @remarks
   * The platform application token issued by the console. When using the application proxy identity, specify the proxied user through opsUserId or opsUserCode based on the application configuration.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The ID of the collaboration space, such as cg_123456.
   * 
   * This parameter is required.
   * 
   * @example
   * cg_123456
   */
  collaborationGroupId?: string;
  /**
   * @remarks
   * The whitelist of technical names for the attributes of the core object.
   * 
   * This parameter is required.
   * 
   * @example
   * ["name","stage"]
   */
  coreAttributeNames?: string[];
  /**
   * @remarks
   * For the specified mode, pass 1 to 200 distinct core object IDs. For the ALL mode, pass an empty array or omit this parameter.
   * 
   * @example
   * ["opp_1001"]
   */
  coreObjectIds?: string[];
  /**
   * @remarks
   * The technical name of the core object type for the business scope.
   * 
   * This parameter is required.
   * 
   * @example
   * opportunity
   */
  coreObjectType?: string;
  /**
   * @remarks
   * The directly associated analysis views. If omitted, this is processed as an empty list.
   * 
   * @example
   * [{"analysisName":"opportunity_summary","relationPath":["summarized_by"],"attributeNames":["name"]}]
   */
  directAnalysisViews?: SetCollaborationGroupBusinessScopeRequestDirectAnalysisViews[];
  /**
   * @remarks
   * The direct association configurations. If omitted, this is processed as an empty list.
   * 
   * @example
   * [{"targetObjectType":"account","relationPath":["belongs_to"],"attributeNames":["name"]}]
   */
  directRelations?: SetCollaborationGroupBusinessScopeRequestDirectRelations[];
  /**
   * @remarks
   * The current scope version. Pass 0 for the initial setup.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  expectedScopeVersion?: number;
  /**
   * @remarks
   * The technical name of the published semantic graph.
   * 
   * This parameter is required.
   * 
   * @example
   * sales_graph
   */
  graphName?: string;
  /**
   * @remarks
   * The indirect association configurations. If omitted, this is processed as an empty list.
   * 
   * @example
   * [{"targetObjectType":"customer","viaObjectType":"account","relationPath":["belongs_to","managed_by"],"attributeNames":["name"]}]
   */
  indirectRelations?: SetCollaborationGroupBusinessScopeRequestIndirectRelations[];
  /**
   * @remarks
   * The user code of the proxied user within the tenant. Used only when the application is configured to proxy by external user code.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The WinNexo platform user ID of the proxied user. Used only when the application is configured to proxy by platform user ID.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The scope mode. Valid values:
   * - SPECIFIED: specified objects.
   * - ALL: all objects dynamically selected.
   * 
   * This parameter is required.
   * 
   * @example
   * SPECIFIED
   */
  scopeMode?: string;
  /**
   * @remarks
   * The ID of the target tenant. The caller must have access permissions for the target tenant. If omitted, the valid tenant is resolved based on existing identity rules.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      collaborationGroupId: 'collaborationGroupId',
      coreAttributeNames: 'coreAttributeNames',
      coreObjectIds: 'coreObjectIds',
      coreObjectType: 'coreObjectType',
      directAnalysisViews: 'directAnalysisViews',
      directRelations: 'directRelations',
      expectedScopeVersion: 'expectedScopeVersion',
      graphName: 'graphName',
      indirectRelations: 'indirectRelations',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      scopeMode: 'scopeMode',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      collaborationGroupId: 'string',
      coreAttributeNames: { 'type': 'array', 'itemType': 'string' },
      coreObjectIds: { 'type': 'array', 'itemType': 'string' },
      coreObjectType: 'string',
      directAnalysisViews: { 'type': 'array', 'itemType': SetCollaborationGroupBusinessScopeRequestDirectAnalysisViews },
      directRelations: { 'type': 'array', 'itemType': SetCollaborationGroupBusinessScopeRequestDirectRelations },
      expectedScopeVersion: 'number',
      graphName: 'string',
      indirectRelations: { 'type': 'array', 'itemType': SetCollaborationGroupBusinessScopeRequestIndirectRelations },
      opsUserCode: 'string',
      opsUserId: 'string',
      scopeMode: 'string',
      tenantId: 'string',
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

