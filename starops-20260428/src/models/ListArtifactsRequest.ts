// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListArtifactsRequest extends $dara.Model {
  /**
   * @remarks
   * The artifact path.
   * 
   * This parameter is required.
   * 
   * @example
   * missions/mission-xxx/artifacts/2026-05/05-01/
   */
  artifactPath?: string;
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
   * The pagination token. Omit this parameter for the first query. To query the next page in the same directory, pass the `nextToken` value returned in the previous response as is.
   * 
   * @example
   * agents/1234567890123456/test/home/starops/missions/mission-xxx/artifacts/2026-05/05-01/xxxx.md
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      artifactPath: 'artifactPath',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      artifactPath: 'string',
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

