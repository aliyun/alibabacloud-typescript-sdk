// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetEntityPortraitResponseBodySectionsSourceDocuments extends $dara.Model {
  /**
   * @remarks
   * The original text of the architecture document at the time of writing.
   * 
   * @example
   * The node pool uses pay-as-you-go elastic nodes
   */
  content?: string;
  /**
   * @remarks
   * The stable name of the architecture document within the dimension.
   * 
   * @example
   * vpc-plan
   */
  docSlug?: string;
  /**
   * @remarks
   * The source of the architecture document. If no source is provided, this parameter is null.
   * 
   * @example
   * gitops
   * 
   * **if can be null:**
   * true
   */
  source?: string;
  /**
   * @remarks
   * The title of the architecture document. If no title is provided, this parameter is null.
   * 
   * @example
   * Production cluster VPC planning
   * 
   * **if can be null:**
   * true
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      docSlug: 'docSlug',
      source: 'source',
      title: 'title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      docSlug: 'string',
      source: 'string',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEntityPortraitResponseBodySections extends $dara.Model {
  /**
   * @remarks
   * The main profile text, which is identical to the context.
   * 
   * @example
   * The node pool uses pay-as-you-go elastic nodes
   */
  content?: string;
  /**
   * @remarks
   * The profile context after summary extraction. If the summary has not been generated, this parameter is an empty string.
   * 
   * @example
   * The node pool uses pay-as-you-go elastic nodes
   */
  context?: string;
  /**
   * @remarks
   * The dimension ID.
   * 
   * @example
   * infrastructure
   */
  dimension?: string;
  /**
   * @remarks
   * The extraction progress. Valid values: none (no architecture source text is available), pending (the source text is saved but fact extraction is incomplete), extracting (facts are extracted but the summary is not up to date), ready (the summary is up to date), and failed (the most recent summary refresh failed).
   * 
   * @example
   * ready
   */
  extractionStatus?: string;
  /**
   * @remarks
   * The types of facts read for this dimension.
   * 
   * @example
   * ["observation"]
   */
  factTypes?: string[];
  /**
   * @remarks
   * Indicates whether the profile is stale.
   * 
   * @example
   * false
   */
  isStale?: boolean;
  /**
   * @remarks
   * The memory watermark read by the profile. If the profile has not been refreshed, this parameter is null.
   * 
   * @example
   * 2026-12-01T11:51:00Z
   * 
   * **if can be null:**
   * true
   */
  lastMemorySeenAt?: string;
  /**
   * @remarks
   * The time of the most recent refresh. If the profile has not been refreshed, this parameter is null.
   * 
   * @example
   * 2026-12-01T06:00:00Z
   * 
   * **if can be null:**
   * true
   */
  lastRefreshedAt?: string;
  /**
   * @remarks
   * The dimension name.
   * 
   * @example
   * Infrastructure and runtime foundation
   */
  name?: string;
  /**
   * @remarks
   * Indicates whether the profile refresh is paused.
   * 
   * @example
   * false
   */
  refreshPaused?: boolean;
  /**
   * @remarks
   * The architecture source documents written for this dimension. Multiple documents can exist for the same dimension. Inspection notes are not included here.
   * 
   * @example
   * [{"docSlug":"vpc-plan","title":"生产集群 VPC 规划","source":"gitops","content":"节点池使用按量付费弹性节点。"}]
   */
  sourceDocuments?: GetEntityPortraitResponseBodySectionsSourceDocuments[];
  /**
   * @remarks
   * The structured output. If no structured result is available, this parameter is null.
   * 
   * @example
   * {"nodePool":"spot"}
   * 
   * **if can be null:**
   * true
   */
  structuredOutput?: { [key: string]: any };
  /**
   * @remarks
   * The mental model tags, such as layer:arch and dim:security.
   * 
   * @example
   * ["layer:arch","dim:security"]
   */
  tags?: string[];
  /**
   * @remarks
   * The updates that have not been consolidated into the profile.
   * 
   * @example
   * ["新增一条节点池说明"]
   */
  unconsolidatedUpdates?: string[];
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      context: 'context',
      dimension: 'dimension',
      extractionStatus: 'extractionStatus',
      factTypes: 'factTypes',
      isStale: 'isStale',
      lastMemorySeenAt: 'lastMemorySeenAt',
      lastRefreshedAt: 'lastRefreshedAt',
      name: 'name',
      refreshPaused: 'refreshPaused',
      sourceDocuments: 'sourceDocuments',
      structuredOutput: 'structuredOutput',
      tags: 'tags',
      unconsolidatedUpdates: 'unconsolidatedUpdates',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      context: 'string',
      dimension: 'string',
      extractionStatus: 'string',
      factTypes: { 'type': 'array', 'itemType': 'string' },
      isStale: 'boolean',
      lastMemorySeenAt: 'string',
      lastRefreshedAt: 'string',
      name: 'string',
      refreshPaused: 'boolean',
      sourceDocuments: { 'type': 'array', 'itemType': GetEntityPortraitResponseBodySectionsSourceDocuments },
      structuredOutput: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      tags: { 'type': 'array', 'itemType': 'string' },
      unconsolidatedUpdates: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.factTypes)) {
      $dara.Model.validateArray(this.factTypes);
    }
    if(Array.isArray(this.sourceDocuments)) {
      $dara.Model.validateArray(this.sourceDocuments);
    }
    if(this.structuredOutput) {
      $dara.Model.validateMap(this.structuredOutput);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    if(Array.isArray(this.unconsolidatedUpdates)) {
      $dara.Model.validateArray(this.unconsolidatedUpdates);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEntityPortraitResponseBody extends $dara.Model {
  /**
   * @remarks
   * The entity ID.
   * 
   * @example
   * c1a2b3c4d5e6f7890
   */
  entityId?: string;
  /**
   * @remarks
   * The entity type.
   * 
   * @example
   * acs.ack.cluster
   */
  entityType?: string;
  /**
   * @remarks
   * The profile sections grouped by cognitive dimension. Each section includes the architecture source text, extraction progress, and summary context. Inspection source text is not included here and can be obtained by querying evidence or reasoning.
   * 
   * @example
   * [{"dimension":"infrastructure","name":"基础设施与运行底座","content":"节点池使用按量付费弹性节点。","context":"节点池使用按量付费弹性节点。","sourceDocuments":[{"docSlug":"vpc-plan","title":"生产集群 VPC 规划","source":"gitops","content":"节点池使用按量付费弹性节点。"}],"extractionStatus":"ready","structuredOutput":{"nodePool":"spot"},"isStale":false,"refreshPaused":false,"lastRefreshedAt":"2026-12-01T06:00:00Z","unconsolidatedUpdates":[]}]
   */
  sections?: GetEntityPortraitResponseBodySections[];
  /**
   * @remarks
   * The workspace.
   * 
   * @example
   * prod-cn-beijing
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      entityId: 'entityId',
      entityType: 'entityType',
      sections: 'sections',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      entityId: 'string',
      entityType: 'string',
      sections: { 'type': 'array', 'itemType': GetEntityPortraitResponseBodySections },
      workspace: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.sections)) {
      $dara.Model.validateArray(this.sections);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

