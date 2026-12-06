// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAppLoginMethodsRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The Wanxiaozhi business instance ID. The ID must be 1 to 128 characters in length and can contain letters, digits, underscores, periods, colons, and hyphens.
   * 
   * This parameter is required.
   * 
   * @example
   * WS20261206090000000001
   */
  bizId?: string;
  /**
   * @remarks
   * The reserved pagination field. This operation returns all valid logon methods for the instance at once. Omit this parameter when you call this operation.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The reserved pagination cursor field. This operation does not require pagination. Omit this parameter when you call this operation.
   * 
   * @example
   * page-cursor-example-001
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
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

