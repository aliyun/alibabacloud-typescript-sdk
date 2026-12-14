// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListJobScheduleArtifactsResponseBodyDataItems extends $dara.Model {
  /**
   * @remarks
   * The file type of the artifact. Valid values: image (images), document (documents), spreadsheet (spreadsheets), ppt (presentations), html (web pages), code (code files), and other (others).
   * 
   * This parameter is required.
   * 
   * @example
   * document
   */
  fileType?: string;
  /**
   * @remarks
   * The unique identifier of the artifact record, which is a decimal numeric string.
   * 
   * This parameter is required.
   * 
   * @example
   * 12345
   */
  id?: string;
  /**
   * @remarks
   * The ID of the scheduled task execution instance that generated the artifact.
   * 
   * This parameter is required.
   * 
   * @example
   * ste_0123456789abcdef0123456789abcdef
   * 
   * **if can be null:**
   * true
   */
  jobExecutionId?: string;
  /**
   * @remarks
   * The ID of the scheduled task to which the artifact belongs.
   * 
   * This parameter is required.
   * 
   * @example
   * st_0123456789abcdef0123456789abcdef
   * 
   * **if can be null:**
   * true
   */
  jobScheduleId?: string;
  /**
   * @remarks
   * The last modification time of the artifact file, in ISO 8601 format with millisecond precision in UTC.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-01-01T02:10:00.000Z
   */
  modifiedAt?: string;
  /**
   * @remarks
   * The actual file name of the artifact.
   * 
   * This parameter is required.
   * 
   * @example
   * report.pdf
   */
  name?: string;
  /**
   * @remarks
   * The relative path of the artifact file in the workspace. The original case is preserved.
   * 
   * This parameter is required.
   * 
   * @example
   * outputs/report.pdf
   */
  path?: string;
  /**
   * @remarks
   * The current name of the scheduled task to which the artifact belongs. If the name is empty, null is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * Daily cloud resource inspection
   * 
   * **if can be null:**
   * true
   */
  sourceName?: string;
  /**
   * @remarks
   * The source type of the artifact. Valid values: CONVERSATION (regular conversation) and SCHEDULED_TASK (scheduled task). This operation always returns SCHEDULED_TASK.
   * 
   * This parameter is required.
   * 
   * @example
   * SCHEDULED_TASK
   */
  sourceType?: string;
  static names(): { [key: string]: string } {
    return {
      fileType: 'fileType',
      id: 'id',
      jobExecutionId: 'jobExecutionId',
      jobScheduleId: 'jobScheduleId',
      modifiedAt: 'modifiedAt',
      name: 'name',
      path: 'path',
      sourceName: 'sourceName',
      sourceType: 'sourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileType: 'string',
      id: 'string',
      jobExecutionId: 'string',
      jobScheduleId: 'string',
      modifiedAt: 'string',
      name: 'string',
      path: 'string',
      sourceName: 'string',
      sourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListJobScheduleArtifactsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of artifact file records, sorted in descending order by file modification time and record ID.
   * 
   * This parameter is required.
   */
  items?: ListJobScheduleArtifactsResponseBodyDataItems[];
  /**
   * @remarks
   * The maximum number of records per page that takes effect for this query.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination cursor for the next page. If the last page is reached or the result is empty, null is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * eyJ2IjoyLCJpZCI6MTIzNDV9
   * 
   * **if can be null:**
   * true
   */
  nextToken?: string;
  /**
   * @remarks
   * The total number of artifacts that match the current filter conditions.
   * 
   * This parameter is required.
   * 
   * @example
   * 42
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      items: 'items',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': ListJobScheduleArtifactsResponseBodyDataItems },
      maxResults: 'number',
      nextToken: 'string',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListJobScheduleArtifactsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The paging list and statistics of artifacts for the specified scheduled task.
   * 
   * This parameter is required.
   */
  data?: ListJobScheduleArtifactsResponseBodyData;
  /**
   * @remarks
   * The business error code. This field is not returned if the request is successful.
   * 
   * @example
   * InvalidParameter
   */
  errorCode?: string;
  /**
   * @remarks
   * The HTTP status code. This field is not returned if the request is successful.
   * 
   * @example
   * 400
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The error message. This field is not returned if the request is successful.
   * 
   * @example
   * The request parameters are invalid
   */
  message?: string;
  /**
   * @remarks
   * The request ID, which is used to locate and troubleshoot issues.
   * 
   * This parameter is required.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. A value of true indicates success.
   * 
   * This parameter is required.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      httpStatusCode: 'httpStatusCode',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListJobScheduleArtifactsResponseBodyData,
      errorCode: 'string',
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

