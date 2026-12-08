// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgentSkillsRequest extends $dara.Model {
  /**
   * @remarks
   * The page size. Default value: 10.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Obtain it from the response of the previous query. Do not specify this parameter for the first query.
   * 
   * @example
   * MTA=
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

