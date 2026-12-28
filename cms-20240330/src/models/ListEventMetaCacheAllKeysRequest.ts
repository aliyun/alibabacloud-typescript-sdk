// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEventMetaCacheAllKeysRequest extends $dara.Model {
  /**
   * @remarks
   * The keyword used to filter cache keys by name. You can specify a partial key name.
   * 
   * @example
   * _cms_rule
   */
  keyword?: string;
  /**
   * @remarks
   * The maximum number of cache keys to return for each type. Default value: 100. If you specify a value greater than 200, the value is treated as 200.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. This operation ignores the specified token. You can omit this parameter when you call the operation.
   * 
   * @example
   * 10
   */
  nextToken?: string;
  /**
   * @remarks
   * The workspace identity. If specified, cache keys are filtered exactly by this identity. If omitted, a conditional query is performed based on other conditions.
   * 
   * @example
   * default-cms-cn-hangzhou-278432
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      keyword: 'keyword',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keyword: 'string',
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

