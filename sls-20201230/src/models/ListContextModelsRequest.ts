// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListContextModelsRequest extends $dara.Model {
  /**
   * @remarks
   * The keyword used for fuzzy filtering. This parameter matches the name, display name, and description.
   * 
   * @example
   * order
   */
  keyword?: string;
  /**
   * @remarks
   * The keyword used for fuzzy filtering by name. This parameter matches only the name and does not match the description. It can be combined with the keyword parameter.
   * 
   * @example
   * order
   */
  name?: string;
  /**
   * @remarks
   * The page number. The value starts from 1.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * Queries by reference relationship. Only ContextModel resources that reference the specified project in `sources` are returned. This parameter is used to check which ContextModel resources reference a specific project. **The value must be the full project name and is processed by exact match without fuzzy matching.** For example, if you specify `order-prod`, models that only reference `order-prod-canary` are not returned. The value must be a valid project name. Otherwise, a 400 error is returned.
   * 
   * @example
   * cn-hangzhou-app-logs
   */
  projectName?: string;
  /**
   * @remarks
   * The number of ContextModel resources to return on each page. Valid values: 1 to 1000.
   * 
   * @example
   * 20
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      keyword: 'keyword',
      name: 'name',
      page: 'page',
      projectName: 'projectName',
      size: 'size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keyword: 'string',
      name: 'string',
      page: 'number',
      projectName: 'string',
      size: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

