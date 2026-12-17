// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListArtifactsResponseBodyArtifacts extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the artifact entry is a directory.
   */
  isDirectory?: boolean;
  /**
   * @remarks
   * The last modification time of the current artifact entry.
   * 
   * @example
   * 2026-04-30T16:03:54Z
   */
  lastModified?: string;
  /**
   * @remarks
   * The path of the current artifact entry.
   * 
   * @example
   * missions/mission-report-demo/artifacts/summary.md
   */
  path?: string;
  /**
   * @remarks
   * The size of the current artifact entry.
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
   * The list of artifacts returned by this query.
   */
  artifacts?: ListArtifactsResponseBodyArtifacts[];
  /**
   * @remarks
   * The maximum number of results used in this paging query.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The token used to query the next page.
   * 
   * @example
   * agents/1234567890123456/de-report-demo/home/starops/missions/mission-report-demo/artifacts/summary.md
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 0A1B2C3D-4E5F-6789-ABCD-1234567890AB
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

