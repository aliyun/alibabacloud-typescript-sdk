// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListArtifactsRequest extends $dara.Model {
  /**
   * @remarks
   * The path for which to list artifacts.
   * 
   * This parameter is required.
   * 
   * @example
   * missions/mission-report-demo/artifacts
   */
  artifactPath?: string;
  /**
   * @remarks
   * The maximum number of artifact entries to return per page.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The token used to query the next page. Use the `nextToken` value from the previous response.
   * 
   * @example
   * agents/1234567890123456/de-report-demo/home/starops/missions/mission-report-demo/artifacts/summary.md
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

