// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMissionsRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the digital employee. If you specify a non-empty value, missions are filtered by exact match of the name. If you omit this parameter or specify an empty string, missions are not filtered by digital employee.
   * 
   * @example
   * custom-emp
   */
  digitalEmployeeName?: string;
  /**
   * @remarks
   * The maximum number of missions to return per page. Minimum value: 1. Maximum value: 100. Default value: 20.
   * 
   * @example
   * 1
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination cursor. You can omit this parameter for the first query. To query the next page, pass the nextToken value from the previous response as is.
   * 
   * @example
   * pY4F9_xA2-Vw1Q6R3s0nBA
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

