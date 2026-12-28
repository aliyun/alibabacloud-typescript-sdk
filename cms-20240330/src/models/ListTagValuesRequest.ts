// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTagValuesRequest extends $dara.Model {
  /**
   * @remarks
   * The tag category used for filtering. Valid values:
   * - all: All tags.
   * - custom: Custom tags.
   * - system: System tags.
   * Default value: all.
   * 
   * @example
   * custom
   */
  category?: string;
  /**
   * @remarks
   * The tag key for which to list values.
   * 
   * This parameter is required.
   * 
   * @example
   * env
   */
  key?: string;
  /**
   * @remarks
   * The maximum number of tag values to return per page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. This parameter is optional for the first query. To query the next page, pass the nextToken value from the previous response as is, and keep the resourceType, key, and category parameters unchanged.
   * 
   * @example
   * cGFnaW5hdGlvbi10b2tlbi1mb3JtYXQtZXhhbXBsZS1vbmx5
   */
  nextToken?: string;
  /**
   * @remarks
   * The resource type for which to query tag values, such as Workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * Workspace
   */
  resourceType?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'category',
      key: 'key',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      resourceType: 'resourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      key: 'string',
      maxResults: 'number',
      nextToken: 'string',
      resourceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

