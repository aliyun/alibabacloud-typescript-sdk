// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMemoryRulesRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the rule is enabled.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The maximum number of records to return per page. Default value: 100. Valid values: 1 to 100.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The keyword used for fuzzy filtering by name.
   * 
   * @example
   * Preference
   */
  nameLike?: string;
  /**
   * @remarks
   * The token for the next page. Omit this parameter for the first query. To query the next page, use the value returned in the previous response and keep other filter conditions unchanged.
   * 
   * @example
   * eyJvZmZzZXQiOjIwMH0=
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      enabled: 'enabled',
      maxResults: 'maxResults',
      nameLike: 'nameLike',
      nextToken: 'nextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      maxResults: 'number',
      nameLike: 'string',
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

