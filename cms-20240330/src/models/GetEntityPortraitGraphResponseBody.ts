// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetEntityPortraitGraphResponseBodyEdges extends $dara.Model {
  /**
   * @remarks
   * The entity name on the relationship.
   * 
   * @example
   * nodepool
   */
  entityName?: string;
  /**
   * @remarks
   * The edge ID.
   * 
   * @example
   * edge_01
   */
  id?: string;
  /**
   * @remarks
   * The relationship type.
   * 
   * @example
   * semantic
   */
  linkType?: string;
  /**
   * @remarks
   * The source node.
   * 
   * @example
   * mem_01
   */
  source?: string;
  /**
   * @remarks
   * The target node.
   * 
   * @example
   * mem_02
   */
  target?: string;
  /**
   * @remarks
   * The relationship weight.
   * 
   * @example
   * 0.8
   */
  weight?: number;
  static names(): { [key: string]: string } {
    return {
      entityName: 'entityName',
      id: 'id',
      linkType: 'linkType',
      source: 'source',
      target: 'target',
      weight: 'weight',
    };
  }

  static types(): { [key: string]: any } {
    return {
      entityName: 'string',
      id: 'string',
      linkType: 'string',
      source: 'string',
      target: 'string',
      weight: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEntityPortraitGraphResponseBodyNodes extends $dara.Model {
  /**
   * @remarks
   * The context.
   * 
   * @example
   * The node pool uses pay-as-you-go elastic nodes
   */
  context?: string;
  /**
   * @remarks
   * The entities.
   * 
   * @example
   * nodepool
   */
  entities?: string;
  /**
   * @remarks
   * The fact type. The value is null if the node does not have a type.
   * 
   * @example
   * world
   * 
   * **if can be null:**
   * true
   */
  factType?: string;
  /**
   * @remarks
   * The node ID.
   * 
   * @example
   * mem_01
   */
  id?: string;
  /**
   * @remarks
   * The node label.
   * 
   * @example
   * world
   */
  label?: string;
  /**
   * @remarks
   * The time when the fact was mentioned. The value is null if the mention time is not available.
   * 
   * @example
   * 2026-12-01T06:00:00Z
   * 
   * **if can be null:**
   * true
   */
  mentionedAt?: string;
  /**
   * @remarks
   * The time when the fact occurred. The value is null if the occurrence time is not available.
   * 
   * @example
   * 2026-12-01T06:00:00Z
   * 
   * **if can be null:**
   * true
   */
  occurredStart?: string;
  /**
   * @remarks
   * The tags.
   * 
   * @example
   * ["infrastructure"]
   */
  tags?: string[];
  /**
   * @remarks
   * The fact text.
   * 
   * @example
   * The node pool uses pay-as-you-go elastic nodes
   */
  text?: string;
  static names(): { [key: string]: string } {
    return {
      context: 'context',
      entities: 'entities',
      factType: 'factType',
      id: 'id',
      label: 'label',
      mentionedAt: 'mentionedAt',
      occurredStart: 'occurredStart',
      tags: 'tags',
      text: 'text',
    };
  }

  static types(): { [key: string]: any } {
    return {
      context: 'string',
      entities: 'string',
      factType: 'string',
      id: 'string',
      label: 'string',
      mentionedAt: 'string',
      occurredStart: 'string',
      tags: { 'type': 'array', 'itemType': 'string' },
      text: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEntityPortraitGraphResponseBody extends $dara.Model {
  /**
   * @remarks
   * The edges between facts. The edges connect only the nodes returned in the current request.
   * 
   * @example
   * [{"id":"edge_01","source":"mem_01","target":"mem_02","linkType":"semantic","weight":0.8,"entityName":"nodepool"}]
   */
  edges?: GetEntityPortraitGraphResponseBodyEdges[];
  /**
   * @remarks
   * The actual maximum number of nodes returned in the current request.
   * 
   * @example
   * 1000
   */
  limit?: number;
  /**
   * @remarks
   * The fact nodes.
   * 
   * @example
   * [{"id":"mem_01","label":"world","text":"节点池使用按量付费弹性节点。","factType":"world","context":"节点池使用按量付费弹性节点。","entities":"nodepool","tags":["infrastructure"],"occurredStart":"2026-12-01T06:00:00Z","mentionedAt":"2026-12-01T06:00:00Z"}]
   */
  nodes?: GetEntityPortraitGraphResponseBodyNodes[];
  /**
   * @remarks
   * The total number of facts that meet the filter conditions.
   * 
   * @example
   * 12
   */
  total?: number;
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
      edges: 'edges',
      limit: 'limit',
      nodes: 'nodes',
      total: 'total',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      edges: { 'type': 'array', 'itemType': GetEntityPortraitGraphResponseBodyEdges },
      limit: 'number',
      nodes: { 'type': 'array', 'itemType': GetEntityPortraitGraphResponseBodyNodes },
      total: 'number',
      workspace: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.edges)) {
      $dara.Model.validateArray(this.edges);
    }
    if(Array.isArray(this.nodes)) {
      $dara.Model.validateArray(this.nodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

