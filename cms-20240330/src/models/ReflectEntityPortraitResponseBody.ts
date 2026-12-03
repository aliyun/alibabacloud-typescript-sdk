// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ReflectEntityPortraitResponseBodyCitations extends $dara.Model {
  /**
   * @remarks
   * The names of the cited directives.
   * 
   * @example
   * ["prefer-spot"]
   */
  directiveNames?: string[];
  /**
   * @remarks
   * The IDs of the cited facts.
   * 
   * @example
   * ["mem_01"]
   */
  memoryIds?: string[];
  /**
   * @remarks
   * The IDs of the cited mental models.
   * 
   * @example
   * ["infrastructure"]
   */
  mentalModelIds?: string[];
  static names(): { [key: string]: string } {
    return {
      directiveNames: 'directiveNames',
      memoryIds: 'memoryIds',
      mentalModelIds: 'mentalModelIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      directiveNames: { 'type': 'array', 'itemType': 'string' },
      memoryIds: { 'type': 'array', 'itemType': 'string' },
      mentalModelIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.directiveNames)) {
      $dara.Model.validateArray(this.directiveNames);
    }
    if(Array.isArray(this.memoryIds)) {
      $dara.Model.validateArray(this.memoryIds);
    }
    if(Array.isArray(this.mentalModelIds)) {
      $dara.Model.validateArray(this.mentalModelIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ReflectEntityPortraitResponseBody extends $dara.Model {
  /**
   * @remarks
   * The inference answer.
   * 
   * @example
   * The node pool uses pay-as-you-go auto scaling nodes
   */
  answer?: string;
  /**
   * @remarks
   * The evidence cited in the answer.
   * 
   * @example
   * {"memoryIds":["mem_01"],"mentalModelIds":["infrastructure"],"directiveNames":[]}
   */
  citations?: ReflectEntityPortraitResponseBodyCitations;
  /**
   * @remarks
   * The structured answer parsed according to the JSON Schema. This value is null if no structured answer is available.
   * 
   * @example
   * {"summary":"节点池使用按量付费弹性节点。"}
   * 
   * **if can be null:**
   * true
   */
  structuredOutput?: { [key: string]: any };
  /**
   * @remarks
   * Indicates whether the answer lacks supporting evidence.
   * 
   * @example
   * false
   */
  ungroundedWarning?: boolean;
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
      answer: 'answer',
      citations: 'citations',
      structuredOutput: 'structuredOutput',
      ungroundedWarning: 'ungroundedWarning',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      answer: 'string',
      citations: ReflectEntityPortraitResponseBodyCitations,
      structuredOutput: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      ungroundedWarning: 'boolean',
      workspace: 'string',
    };
  }

  validate() {
    if(this.citations && typeof (this.citations as any).validate === 'function') {
      (this.citations as any).validate();
    }
    if(this.structuredOutput) {
      $dara.Model.validateMap(this.structuredOutput);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

