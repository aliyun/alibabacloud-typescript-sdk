// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMissionsRequest extends $dara.Model {
  /**
   * @remarks
   * Filters the results by the exact name of the associated digital employee.
   * 
   * @example
   * ops-bot
   */
  digitalEmployeeName?: string;
  /**
   * @remarks
   * The maximum number of records to return per page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination cursor token. Pass the nextToken returned from the previous query to retrieve the next page of results.
   * 
   * @example
   * eyJpZCI6MTAwfQ
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      digitalEmployeeName: 'digitalEmployeeName',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      digitalEmployeeName: 'string',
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

