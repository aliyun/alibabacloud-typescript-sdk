// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListArtifactsResponseBodyArtifacts extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the artifact is a directory.
   * 
   * @example
   * false
   */
  isDirectory?: boolean;
  /**
   * @remarks
   * The last modified time.
   * 
   * @example
   * 2026-04-30T16:03:54Z
   */
  lastModified?: string;
  /**
   * @remarks
   * The path.
   * 
   * @example
   * missions/mission-xxx/artifacts/2026-05/05-01/xxxx.md
   */
  path?: string;
  /**
   * @remarks
   * The size.
   * 
   * @example
   * 21950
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

export class ListArtifactsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of artifacts.
   * 
   * @example
   * [{"path":"reports/summary.pdf","size":1024,"lastModified":"2026-05-25T08:00:00Z","isDirectory":false}]
   */
  artifacts?: ListArtifactsResponseBodyArtifacts[];
  /**
   * @remarks
   * The maximum number of results to return.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token for the next page. An empty string indicates that no more results are available. To query the next page, pass this value as is in the request for the same directory.
   * 
   * @example
   * agents/1234567890123456/test/home/starops/missions/mission-xxx/artifacts/2026-05/05-01/xxxx.md
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 8FDE2569-626B-5176-9844-28877A*****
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
      artifacts: { 'type': 'array', 'itemType': ListArtifactsResponseBodyArtifacts },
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

