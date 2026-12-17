// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PutPipelineDraftRequest extends $dara.Model {
  /**
   * @remarks
   * The draft type. DRAFT indicates an unpublished draft, and PUBLISHED indicates a published snapshot. If omitted, the default value is DRAFT.
   * 
   * @example
   * PUBLISHED
   */
  draftType?: string;
  /**
   * @remarks
   * The full JSON content of the draft used to restore the editing state. Maximum size: 2 MiB.
   * 
   * @example
   * {"version":1,"taskId":"task-uuid-1","scope":{"regionId":"cn-hangzhou","agentSpaceName":"my-agent-space","sourceProject":"demo-project","sourceLogstore":"demo-logstore","modeKey":"create"},"rowModel":"trace","fieldRecords":{},"createdAt":1796868000000,"updatedAt":1796868300000}
   */
  payload?: any;
  /**
   * @remarks
   * The associated pipeline name. This parameter is required for PUBLISHED and must be omitted or left as an empty string for DRAFT.
   * 
   * @example
   * my-pipeline
   */
  pipelineName?: string;
  /**
   * @remarks
   * The optional JSON summary used to display information such as the source and field count. Maximum size: 16 KiB. If omitted, the server extracts it from the full content.
   * 
   * @example
   * {"rowModel":"trace","sourceProject":"demo-project","sourceLogstore":"demo-logstore","modeKey":"create","totalFields":0,"pickerRecordCount":0,"previewNames":"","hasEntryState":false,"createdAt":1796868000000,"updatedAt":1796868300000}
   */
  summary?: any;
  static names(): { [key: string]: string } {
    return {
      draftType: 'draftType',
      payload: 'payload',
      pipelineName: 'pipelineName',
      summary: 'summary',
    };
  }

  static types(): { [key: string]: any } {
    return {
      draftType: 'string',
      payload: 'any',
      pipelineName: 'string',
      summary: 'any',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

