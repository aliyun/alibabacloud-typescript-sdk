// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryEntityPortraitResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The related entities.
   * 
   * @example
   * ["nodepool"]
   */
  entities?: string[];
  /**
   * @remarks
   * The fact type. This value is null if the evidence has no type.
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
   * The evidence ID.
   * 
   * @example
   * mem_01
   */
  id?: string;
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
   * The evidence text.
   * 
   * @example
   * The node pool uses pay-as-you-go elastic nodes
   */
  text?: string;
  /**
   * @remarks
   * The fact time in ISO 8601 UTC format (YYYY-MM-DDTHH:mm:ssZ). This value is null if the evidence has no time.
   * 
   * @example
   * 2026-12-01T06:00:00Z
   * 
   * **if can be null:**
   * true
   */
  timestamp?: string;
  static names(): { [key: string]: string } {
    return {
      entities: 'entities',
      factType: 'factType',
      id: 'id',
      tags: 'tags',
      text: 'text',
      timestamp: 'timestamp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      entities: { 'type': 'array', 'itemType': 'string' },
      factType: 'string',
      id: 'string',
      tags: { 'type': 'array', 'itemType': 'string' },
      text: 'string',
      timestamp: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.entities)) {
      $dara.Model.validateArray(this.entities);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryEntityPortraitResponseBody extends $dara.Model {
  /**
   * @remarks
   * The evidence.
   * 
   * @example
   * [{"id":"mem_01","text":"The node pool uses pay-as-you-go elastic nodes.","factType":"world","timestamp":"2026-12-01T06:00:00Z","tags":["infrastructure"],"entities":["nodepool"]}]
   */
  items?: QueryEntityPortraitResponseBodyItems[];
  /**
   * @remarks
   * The raw evidence chunks. This field is empty if needRawEvidence is set to false.
   * 
   * @example
   * {}
   */
  rawChunks?: { [key: string]: any };
  /**
   * @remarks
   * The source facts corresponding to the evidence.
   * 
   * @example
   * {"mem_01":{"text":"The node pool uses pay-as-you-go elastic nodes."}}
   */
  sourceFacts?: { [key: string]: any };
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
      items: 'items',
      rawChunks: 'rawChunks',
      sourceFacts: 'sourceFacts',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': QueryEntityPortraitResponseBodyItems },
      rawChunks: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      sourceFacts: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      workspace: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    if(this.rawChunks) {
      $dara.Model.validateMap(this.rawChunks);
    }
    if(this.sourceFacts) {
      $dara.Model.validateMap(this.sourceFacts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

