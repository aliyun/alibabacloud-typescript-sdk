// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListLoopieArtifactsResponseBodyArtifacts extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the item is a directory. A value of true indicates a directory, and a value of false indicates a file.
   * 
   * @example
   * false
   */
  isDirectory?: boolean;
  /**
   * @remarks
   * The last modified time of the file. An empty string may be returned for a directory.
   * 
   * @example
   * 2026-12-01T08:05:00Z
   */
  lastModified?: string;
  /**
   * @remarks
   * The relative path of the file or directory. When downloading a file, pass the file path as the artifactPath parameter.
   * 
   * @example
   * threads/thread-abc123/report.md
   */
  path?: string;
  /**
   * @remarks
   * The size of the file, in bytes.
   * 
   * @example
   * 2048
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      isDirectory: 'isDirectory',
      lastModified: 'lastModified',
      path: 'path',
      size: 'size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      isDirectory: 'boolean',
      lastModified: 'string',
      path: 'string',
      size: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListLoopieArtifactsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of files and subdirectories in the current directory.
   * 
   * @example
   * [{"path":"threads/thread-abc123/report.md","size":2048,"lastModified":"2026-12-01T08:05:00Z","isDirectory":false}]
   */
  artifacts?: ListLoopieArtifactsResponseBodyArtifacts[];
  /**
   * @remarks
   * The maximum number of files and directories to return per page.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token for the next page. If this parameter is not returned or is empty, it indicates that the last page is reached.
   * 
   * @example
   * token-example-002
   */
  nextToken?: string;
  /**
   * @remarks
   * The unique identifier of the request, which is used for troubleshooting.
   * 
   * @example
   * 7B6B5D4C-3F28-4AE2-9BCF-98B4A7A3C211
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      artifacts: 'artifacts',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      artifacts: { 'type': 'array', 'itemType': ListLoopieArtifactsResponseBodyArtifacts },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.artifacts)) {
      $dara.Model.validateArray(this.artifacts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

