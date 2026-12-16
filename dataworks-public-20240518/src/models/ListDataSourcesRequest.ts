// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDataSourcesRequest extends $dara.Model {
  /**
   * @remarks
   * The environment type of the data source. Valid values:
   * - Dev: development environment.
   * - Prod: production environment.
   * 
   * @example
   * Prod
   */
  envType?: string;
  /**
   * @remarks
   * The name of the data source. Fuzzy match is supported.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The sort order of the data sources. Valid values:
   * - Desc: descending order.
   * - Asc: ascending order.
   * 
   * Default value: Desc.
   * 
   * @example
   * Desc
   */
  order?: string;
  /**
   * @remarks
   * The page number. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 10. Maximum value: 100.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the DataWorks workspace. You can log on to the [DataWorks console](https://workbench.data.aliyun.com/console) and go to the Workspace Management page to obtain the workspace ID.
   * 
   * This parameter specifies the DataWorks workspace for the current API call.
   * 
   * This parameter is required.
   * 
   * @example
   * 17820
   */
  projectId?: number;
  /**
   * @remarks
   * The field by which to sort the data sources. Valid values:
   * - CreateTime: sort by creation time.
   * - Id: sort by data source ID.
   * - Name: sort by data source name.
   * 
   * Default value: CreateTime.
   * 
   * @example
   * CreateTime
   */
  sortBy?: string;
  /**
   * @remarks
   * The tags of the data sources. You can filter data sources by tag.
   * - Multiple values are connected by the AND operator. For example, if you specify `["tag1", "tag2", "tag3"]`, the system queries data sources that have all three tags.
   * - If you do not specify this parameter or leave it empty, no tag filtering is applied. You can specify up to 10 tags.
   * 
   * @example
   * ["tag1", "tag2", "tag3"]
   */
  tags?: string;
  /**
   * @remarks
   * The types of the data sources used to filter the query results. You can specify multiple types.
   */
  types?: string[];
  static names(): { [key: string]: string } {
    return {
      envType: 'EnvType',
      name: 'Name',
      order: 'Order',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      projectId: 'ProjectId',
      sortBy: 'SortBy',
      tags: 'Tags',
      types: 'Types',
    };
  }

  static types(): { [key: string]: any } {
    return {
      envType: 'string',
      name: 'string',
      order: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      projectId: 'number',
      sortBy: 'string',
      tags: 'string',
      types: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.types)) {
      $dara.Model.validateArray(this.types);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

