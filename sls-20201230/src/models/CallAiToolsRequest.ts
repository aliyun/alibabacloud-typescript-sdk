// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CallAiToolsRequest extends $dara.Model {
  /**
   * @remarks
   * The tool parameters.
   * 
   * @example
   * {
   * 	"durationMs": 386.5,
   * 	"modelCalls": 2,
   * 	"relevanceValidation": "semantic",
   * 	"candidateCount": 1,
   * 	"filtering": {
   * 		"model_not_relevant": 0
   * 	}
   * }
   */
  params?: { [key: string]: string };
  /**
   * @remarks
   * The target region ID.
   * 
   * @example
   * cn-shenzhen
   */
  regionId?: string;
  /**
   * @remarks
   * The name of the tool. This parameter is required. It is used to identify and reference the tool and must be unique within the workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * elevator-timeline-tools
   */
  toolName?: string;
  static names(): { [key: string]: string } {
    return {
      params: 'params',
      regionId: 'regionId',
      toolName: 'toolName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      params: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      regionId: 'string',
      toolName: 'string',
    };
  }

  validate() {
    if(this.params) {
      $dara.Model.validateMap(this.params);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

