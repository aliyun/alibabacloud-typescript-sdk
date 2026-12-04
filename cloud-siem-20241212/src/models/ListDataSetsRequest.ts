// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDataSetsRequest extends $dara.Model {
  /**
   * @remarks
   * The data set ID.
   * 
   * @example
   * dataset-qt0n8246gs9nackg****
   */
  dataSetId?: string;
  /**
   * @remarks
   * The list of data set IDs.
   */
  dataSetIds?: string[];
  /**
   * @remarks
   * The data set name.
   * 
   * @example
   * lmftest
   */
  dataSetName?: string;
  /**
   * @remarks
   * The status of the data set. Valid values:
   * - 0: Deleted.
   * - 1: Enabled.
   * 
   * @example
   * 0
   */
  dataSetStatus?: number;
  /**
   * @remarks
   * The type of the data set. Valid values:
   * - custom: Custom.
   * - preset: Preset.
   * 
   * @example
   * custom
   */
  dataSetType?: string;
  /**
   * @remarks
   * The language of the response message. Valid values:
   * - **zh** (default): Chinese.
   * - **en**: English.
   * This parameter is actually required. If this parameter is not specified, the API returns a 400 error (The specified Lang can not be empty.). Valid values: zh and en.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The maximum number of results returned for each query when the NextToken method is used. Value range: 1 to 100. Default value: 50.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The token to start the next query.
   * 
   * @example
   * AAAAAUqcj6VO4E3ECWIrFczs****
   */
  nextToken?: string;
  /**
   * @remarks
   * The sort direction. Valid values:
   * - **asc** (default): Ascending order.
   * - **desc**: Descending order.
   * 
   * @example
   * asc
   */
  orderDirection?: string;
  /**
   * @remarks
   * The sort field. Valid values:
   * - GmtCreate: Creation time.
   * - GmtModified: Update time.
   * 
   * @example
   * GmtCreate
   */
  orderFieldName?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The location of the data management center for Threat Analysis. Select the location based on the region of the assets. Valid values:
   * - cn-hangzhou: The assets are in the Chinese mainland.
   * - ap-southeast-1: The assets are outside China.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The user ID of the member whose perspective the administrator switches to.
   * 
   * @example
   * 113091674488****
   */
  roleFor?: number;
  static names(): { [key: string]: string } {
    return {
      dataSetId: 'DataSetId',
      dataSetIds: 'DataSetIds',
      dataSetName: 'DataSetName',
      dataSetStatus: 'DataSetStatus',
      dataSetType: 'DataSetType',
      lang: 'Lang',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      orderDirection: 'OrderDirection',
      orderFieldName: 'OrderFieldName',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      roleFor: 'RoleFor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSetId: 'string',
      dataSetIds: { 'type': 'array', 'itemType': 'string' },
      dataSetName: 'string',
      dataSetStatus: 'number',
      dataSetType: 'string',
      lang: 'string',
      maxResults: 'number',
      nextToken: 'string',
      orderDirection: 'string',
      orderFieldName: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      regionId: 'string',
      roleFor: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.dataSetIds)) {
      $dara.Model.validateArray(this.dataSetIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

