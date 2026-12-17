// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListApplicationsRequest extends $dara.Model {
  /**
   * @remarks
   * The business service version numbers of the applications. You can specify multiple version numbers separated by commas (,). Enter All to return data for all versions. By default, only data associated with stable versions is returned.
   * 
   * @example
   * v1,v2
   */
  appVersions?: string;
  /**
   * @remarks
   * The names of the application clusters. You can specify multiple names separated by commas (,). Enter All to query applications in all clusters under your account. By default, all clusters are queried.
   * 
   * @example
   * poc,pre
   */
  clusterNames?: string;
  /**
   * @remarks
   * The regional statistical level of application edge resources. Valid values:
   * 
   * - National: nationwide
   * - Big: major region
   * - Middle: province
   * - Small: city
   * - RegionId: edge node
   * 
   * Default value: National.
   * 
   * @example
   * National
   */
  level?: string;
  /**
   * @remarks
   * The end time of the query. Format: yyyy-MM-dd. By default, no time limit is applied.
   * 
   * @example
   * 2022-02-20
   */
  maxDate?: string;
  /**
   * @remarks
   * The start time of the query. Format: yyyy-MM-dd. By default, no time limit is applied.
   * 
   * @example
   * 2022-02-15
   */
  minDate?: string;
  /**
   * @remarks
   * Specifies whether to return information in dimensions such as statistical resource instances and container pods. The value is a JSON string. By default, all information is returned.
   * 
   * @example
   * {\"appInfo\":true,\"detailStat\": true, \"appVersionStat\": true, \"districtStat\":true ,\"instanceStat\": true, \"podCountStat\": true}
   */
  outAppInfoParams?: string;
  /**
   * @remarks
   * The page number. The minimum value is 1. This parameter is not required when you export all information.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page in the paging Settings for a paged query. This parameter is not required when you export all entries.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      appVersions: 'AppVersions',
      clusterNames: 'ClusterNames',
      level: 'Level',
      maxDate: 'MaxDate',
      minDate: 'MinDate',
      outAppInfoParams: 'OutAppInfoParams',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appVersions: 'string',
      clusterNames: 'string',
      level: 'string',
      maxDate: 'string',
      minDate: 'string',
      outAppInfoParams: 'string',
      pageNumber: 'number',
      pageSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

