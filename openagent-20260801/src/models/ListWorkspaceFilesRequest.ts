// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListWorkspaceFilesRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of entries to return on a single page. Valid values: a positive integer. Default value: 20. Maximum value: 100.
   * 
   * @example
   * 20
   */
  maxResults?: string;
  /**
   * @remarks
   * The pagination cursor. Do not specify this parameter for the first query. For subsequent queries, pass the nextToken value returned in the response of the previous page.
   * 
   * @example
   * eyJjdXJzb3IiOiJleGFtcGxlIn0=
   */
  nextToken?: string;
  /**
   * @remarks
   * Filters files by the relative path prefix in the workspace. If you do not specify this parameter, files in all paths are returned.
   * 
   * @example
   * output/
   */
  prefix?: string;
  /**
   * @remarks
   * Filters files by category. Valid values: source (uploaded input files) and artifact (generated artifact files). If you do not specify this parameter, all files are returned.
   * 
   * @example
   * artifact
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      prefix: 'prefix',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'string',
      nextToken: 'string',
      prefix: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

