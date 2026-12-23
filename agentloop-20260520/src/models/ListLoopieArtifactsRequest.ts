// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListLoopieArtifactsRequest extends $dara.Model {
  /**
   * @remarks
   * The path of the folder to list. You can specify threads/{threadId}/ or upload/ and their subdirectories. The maximum length of the path is 1,024 bytes.
   * 
   * This parameter is required.
   * 
   * @example
   * threads/thread-abc123/
   */
  artifactPath?: string;
  /**
   * @remarks
   * The maximum number of files and folders to return per page.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Omit this parameter for the first query. For subsequent queries in the same folder, pass the nextToken value from the previous response.
   * 
   * @example
   * token-example-001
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

