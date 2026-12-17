// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PutPipelineDraftResponseBody extends $dara.Model {
  /**
   * @remarks
   * The creation time of the draft in UTC RFC 3339 format.
   * 
   * @example
   * 2026-12-10T02:00:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The draft ID after saving. For published snapshots, the value is published:<pipelineName>.
   * 
   * @example
   * published:my-pipeline
   */
  draftId?: string;
  /**
   * @remarks
   * The draft type after saving. DRAFT indicates an unpublished draft, and PUBLISHED indicates a published snapshot.
   * 
   * @example
   * PUBLISHED
   */
  draftType?: string;
  /**
   * @remarks
   * The full JSON content of the draft after saving, used to restore the editing state.
   * 
   * @example
   * {"version":1,"taskId":"task-uuid-1","scope":{"regionId":"cn-hangzhou","agentSpaceName":"my-agent-space","sourceProject":"demo-project","sourceLogstore":"demo-logstore","modeKey":"create"},"rowModel":"trace","fieldRecords":{},"createdAt":1796868000000,"updatedAt":1796868300000}
   */
  payload?: any;
  /**
   * @remarks
   * The associated pipeline name. An empty string is returned for newly created drafts.
   * 
   * @example
   * my-pipeline
   */
  pipelineName?: string;
  /**
   * @remarks
   * The request ID used to trace this call.
   * 
   * @example
   * 9ACFB10A-1B2C-4D4E-8F60-0123456789AB
   */
  requestId?: string;
  /**
   * @remarks
   * The lightweight JSON summary after saving, used for list display.
   * 
   * @example
   * {"rowModel":"trace","sourceProject":"demo-project","sourceLogstore":"demo-logstore","modeKey":"create","totalFields":0,"pickerRecordCount":0,"previewNames":"","hasEntryState":false,"createdAt":1796868000000,"updatedAt":1796868300000}
   */
  summary?: any;
  /**
   * @remarks
   * The time when the draft was last saved in UTC RFC 3339 format.
   * 
   * @example
   * 2026-12-10T02:05:00Z
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'createTime',
      draftId: 'draftId',
      draftType: 'draftType',
      payload: 'payload',
      pipelineName: 'pipelineName',
      requestId: 'requestId',
      summary: 'summary',
      updateTime: 'updateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      draftId: 'string',
      draftType: 'string',
      payload: 'any',
      pipelineName: 'string',
      requestId: 'string',
      summary: 'any',
      updateTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

