// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAiAgentRegistrationsRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of registration records to return per page. If you omit this parameter or specify a non-positive number, the default value 20 is used. If you specify a value greater than 100, the value 100 is used.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Omit this parameter for the first query. For subsequent queries, pass the non-empty nextToken value returned in the previous response.
   * 
   * @example
   * c3lzOjIw
   */
  nextToken?: string;
  /**
   * @remarks
   * The workspace identifier in the query context.
   * 
   * @example
   * default-cms-0000000000000000-cn-hangzhou
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

