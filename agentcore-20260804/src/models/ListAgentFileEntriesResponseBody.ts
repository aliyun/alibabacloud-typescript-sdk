// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgentFileEntriesResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The item type. Valid values:
   * - FILE: File.
   * - DIRECTORY: Directory.
   * 
   * @example
   * FILE
   */
  kind?: string;
  /**
   * @remarks
   * The time when the item was last modified, in RFC 3339 format.
   * 
   * @example
   * 2026-11-30T01:00:00Z
   */
  lastModified?: string;
  /**
   * @remarks
   * The display name of the item.
   * 
   * @example
   * notes.txt
   */
  name?: string;
  /**
   * @remarks
   * The path of the item in the selected file space. Directory paths end with /.
   * 
   * @example
   * /data/notes.txt
   */
  path?: string;
  /**
   * @remarks
   * Specifies whether the file supports text preview.
   * 
   * @example
   * true
   */
  previewable?: boolean;
  /**
   * @remarks
   * The size of the file, in bytes.
   * 
   * @example
   * 256
   */
  sizeBytes?: number;
  static names(): { [key: string]: string } {
    return {
      kind: 'kind',
      lastModified: 'lastModified',
      name: 'name',
      path: 'path',
      previewable: 'previewable',
      sizeBytes: 'sizeBytes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      kind: 'string',
      lastModified: 'string',
      name: 'string',
      path: 'string',
      previewable: 'boolean',
      sizeBytes: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAgentFileEntriesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business result code.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The HTTP status code returned by the operation.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The items on the current page that meet the conditions, including only the direct children of the current directory.
   */
  items?: ListAgentFileEntriesResponseBodyItems[];
  /**
   * @remarks
   * The actual number of items per page.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The result description of the call.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The token for the next page. This parameter is empty for the last page.
   * 
   * @example
   * page-token-02
   */
  nextToken?: string;
  /**
   * @remarks
   * The unique identifier of the request, which can be used to locate the call record.
   * 
   * @example
   * req-example
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call was successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of direct children in the current directory that meet the filter conditions.
   * 
   * @example
   * 21
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      httpStatusCode: 'httpStatusCode',
      items: 'items',
      maxResults: 'maxResults',
      message: 'message',
      nextToken: 'nextToken',
      requestId: 'requestId',
      success: 'success',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      httpStatusCode: 'number',
      items: { 'type': 'array', 'itemType': ListAgentFileEntriesResponseBodyItems },
      maxResults: 'number',
      message: 'string',
      nextToken: 'string',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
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

