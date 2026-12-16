// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDataQualityAlertRulesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the data quality scan used to filter alert rules. You can use the `PageInfo.DataQualityScans[].Id` value returned by [ListDataQualityScans](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListDataQualityScans).
   * 
   * @example
   * 10001
   */
  dataQualityScanId?: number;
  /**
   * @remarks
   * The page number.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the DataWorks workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * 10001
   */
  projectId?: number;
  /**
   * @remarks
   * The list of fields by which to sort the results. You can sort by fields such as modification time and creation time. The format is "Sort field + Sort order (Desc/Asc)". The default sort order is Asc and can be omitted. Valid values for the sort field:
   * 
   * - CreateTime (Desc/Asc)
   * - Id (Desc/Asc)
   * 
   * @example
   * CreateTime Desc
   */
  sortBy?: string;
  static names(): { [key: string]: string } {
    return {
      dataQualityScanId: 'DataQualityScanId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      projectId: 'ProjectId',
      sortBy: 'SortBy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataQualityScanId: 'number',
      pageNumber: 'number',
      pageSize: 'number',
      projectId: 'number',
      sortBy: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

