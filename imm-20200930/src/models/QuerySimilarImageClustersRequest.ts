// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QuerySimilarImageClustersRequest extends $dara.Model {
  /**
   * @remarks
   * The custom labels used to filter tasks.
   * 
   * @example
   * {"key": "val"}
   */
  customLabels?: string;
  /**
   * @remarks
   * The name of the dataset. For more information about how to obtain the dataset name, see [Create a dataset](https://help.aliyun.com/document_detail/478160.html).
   * 
   * This parameter is required.
   * 
   * @example
   * test-dataset
   */
  datasetName?: string;
  /**
   * @remarks
   * The maximum number of clusters to return. Valid values: (0, 100]. Default value: 100.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * If the total number of files exceeds the value of MaxResults, this token is used for pagination. The system returns the list of file information in lexicographical order starting from NextToken.
   * 
   * > Set this parameter to empty when you call this operation for the first time in a query.
   * 
   * @example
   * CAESEgoQCg4KClVwZGF0ZVRpbWUQARgBIs8ECgkAAJLUwUCAQ****
   */
  nextToken?: string;
  /**
   * @remarks
   * The sort order. Valid values:
   * 
   * - asc: ascending order.
   * - desc: descending order. This is the default value.
   * 
   * @example
   * asc
   */
  order?: string;
  /**
   * @remarks
   * The name of the project. For more information about how to obtain the project name, see [Create a project](https://help.aliyun.com/document_detail/478153.html).
   * 
   * This parameter is required.
   * 
   * @example
   * test-project
   */
  projectName?: string;
  /**
   * @remarks
   * The field by which to sort the results. Valid values:
   * 
   * - CreateTime: the creation time of the cluster.
   * 
   * - UpdateTime: the update time of the cluster. This is the default value.
   * 
   * @example
   * UpdateTime
   */
  sort?: string;
  static names(): { [key: string]: string } {
    return {
      customLabels: 'CustomLabels',
      datasetName: 'DatasetName',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      order: 'Order',
      projectName: 'ProjectName',
      sort: 'Sort',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customLabels: 'string',
      datasetName: 'string',
      maxResults: 'number',
      nextToken: 'string',
      order: 'string',
      projectName: 'string',
      sort: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

