// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPipelineDraftsResponseBodyDrafts extends $dara.Model {
  /**
   * @remarks
   * The time when the draft was created. The time is in the UTC RFC 3339 format.
   * 
   * @example
   * 2026-12-10T02:00:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The unique identifier of the draft. For published snapshots, the value is in the published:<pipelineName> format.
   * 
   * @example
   * published:my-pipeline
   */
  draftId?: string;
  /**
   * @remarks
   * The draft type. Valid values: DRAFT and PUBLISHED.
   * 
   * @example
   * PUBLISHED
   */
  draftType?: string;
  /**
   * @remarks
   * The name of the associated pipeline. An empty string is returned for newly created drafts.
   * 
   * @example
   * my-pipeline
   */
  pipelineName?: string;
  /**
   * @remarks
   * The lightweight JSON summary used to display the draft, which includes information such as the source, number of fields, and time.
   * 
   * @example
   * {"rowModel":"trace","sourceProject":"demo-project","sourceLogstore":"demo-logstore","modeKey":"create","totalFields":0,"pickerRecordCount":0,"previewNames":"","hasEntryState":false,"createdAt":1796868000000,"updatedAt":1796868300000}
   */
  summary?: any;
  /**
   * @remarks
   * The time when the draft was last saved. The time is in the UTC RFC 3339 format.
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
      pipelineName: 'pipelineName',
      summary: 'summary',
      updateTime: 'updateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      draftId: 'string',
      draftType: 'string',
      pipelineName: 'string',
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

export class ListPipelineDraftsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of draft summaries.
   */
  drafts?: ListPipelineDraftsResponseBodyDrafts[];
  /**
   * @remarks
   * The maximum number of results returned in this request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The reserved token for the next page. The current version always returns an empty string.
   * 
   * @example
   * ""
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9ACFB10A-1B2C-3D4E-5F6G-7H8I9J0K1L2M
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      drafts: 'drafts',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      drafts: { 'type': 'array', 'itemType': ListPipelineDraftsResponseBodyDrafts },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.drafts)) {
      $dara.Model.validateArray(this.drafts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

