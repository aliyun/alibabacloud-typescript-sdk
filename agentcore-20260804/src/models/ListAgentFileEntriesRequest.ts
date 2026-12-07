// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgentFileEntriesRequest extends $dara.Model {
  /**
   * @remarks
   * The path of the parent directory in the selected file space. The root directory is /, and subdirectories end with /. If omitted, items are listed from the root directory.
   * 
   * @example
   * /data/
   */
  directory?: string;
  /**
   * @remarks
   * Filters the current directory by item name. If omitted, all direct children are listed.
   * 
   * @example
   * notes
   */
  keyword?: string;
  /**
   * @remarks
   * The item type. Valid values:
   * - FILE: File.
   * - DIRECTORY: Directory.
   * If omitted, both files and directories are listed.
   * 
   * @example
   * FILE
   */
  kind?: string;
  /**
   * @remarks
   * The maximum number of items to return in a single request. If omitted or set to 0, the value defaults to 20. If the value exceeds 100, it is capped at 100. Negative values are invalid.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Omit this parameter for the first request. For subsequent requests, pass the token exactly as returned. The directory, keyword, and type must remain consistent.
   * 
   * @example
   * page-token-02
   */
  nextToken?: string;
  /**
   * @remarks
   * The optional service endpoint ID. If omitted, the workspace of the current agent is selected. If specified, the file space of the endpoint is selected. The pagination token applies only to the original space.
   * 
   * @example
   * se-example
   */
  serviceEndpointId?: string;
  /**
   * @remarks
   * The number of matched items to skip. Default value: 0. If a token is specified, items are skipped starting from the position of the token.
   * 
   * @example
   * 20
   */
  skip?: number;
  static names(): { [key: string]: string } {
    return {
      directory: 'directory',
      keyword: 'keyword',
      kind: 'kind',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      serviceEndpointId: 'serviceEndpointId',
      skip: 'skip',
    };
  }

  static types(): { [key: string]: any } {
    return {
      directory: 'string',
      keyword: 'string',
      kind: 'string',
      maxResults: 'number',
      nextToken: 'string',
      serviceEndpointId: 'string',
      skip: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

