// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListWorkspaceFilesResponseBodyDataFiles extends $dara.Model {
  /**
   * @remarks
   * The relative path of the file in the workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * output/report.md
   */
  path?: string;
  /**
   * @remarks
   * The size of the file, in bytes.
   * 
   * @example
   * 2048
   */
  sizeBytes?: number;
  /**
   * @remarks
   * The last update time of the file, in ISO 8601 format (UTC).
   * 
   * @example
   * 2026-01-01T00:00:00Z
   */
  updatedAt?: string;
  static names(): { [key: string]: string } {
    return {
      path: 'path',
      sizeBytes: 'sizeBytes',
      updatedAt: 'updatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      path: 'string',
      sizeBytes: 'number',
      updatedAt: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWorkspaceFilesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of workspace file entries.
   */
  files?: ListWorkspaceFilesResponseBodyDataFiles[];
  /**
   * @remarks
   * The maximum number of entries returned on a single page for the current query.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination cursor for the next page. If this parameter is empty or not returned, the last page has been reached.
   * 
   * @example
   * eyJjdXJzb3IiOiJleGFtcGxlIn0=
   */
  nextToken?: string;
  /**
   * @remarks
   * The session ID. You can obtain the session ID by calling CreateSession or ListSessions.
   * 
   * This parameter is required.
   * 
   * @example
   * session_example_001
   */
  sessionId?: string;
  static names(): { [key: string]: string } {
    return {
      files: 'files',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      sessionId: 'sessionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      files: { 'type': 'array', 'itemType': ListWorkspaceFilesResponseBodyDataFiles },
      maxResults: 'number',
      nextToken: 'string',
      sessionId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.files)) {
      $dara.Model.validateArray(this.files);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWorkspaceFilesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of session workspace files and pagination information.
   * 
   * This parameter is required.
   */
  data?: ListWorkspaceFilesResponseBodyData;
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
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListWorkspaceFilesResponseBodyData,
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

