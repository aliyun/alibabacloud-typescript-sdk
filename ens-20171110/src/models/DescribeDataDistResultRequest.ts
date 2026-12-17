// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDataDistResultRequest extends $dara.Model {
  /**
   * @remarks
   * The application ID.
   * 
   * This parameter is required.
   * 
   * @example
   * e76f8985-7965-41fc-925b-9648bb6bf650
   */
  appId?: string;
  /**
   * @remarks
   * The names of the data files. This parameter is used as a filter condition for the query. You can specify multiple names separated by commas (,). By default, all data files are queried.
   * 
   * @example
   * cloudgame-shanghai/deploy_app/20220215/1644895216305ACG_M21B-ota-1.1.2-D-0215.0628_V1_0002-pre-weiduan.zip
   */
  dataNames?: string;
  /**
   * @remarks
   * The version numbers of the data files. This parameter is used as a filter condition for the query. You can specify multiple version numbers separated by commas (,). By default, all versions are queried.
   * 
   * @example
   * 4885
   */
  dataVersions?: string;
  /**
   * @remarks
   * The IDs of the ENS edge zones.
   */
  ensRegionIds?: string[];
  /**
   * @remarks
   * The list of edge instance IDs. This parameter is used as a filter condition for the query. You can specify multiple instance IDs separated by commas (,). By default, all instance IDs are queried.
   * 
   * @example
   * i-7ecpqvkicnchxccozrp,i-6ecpqvkicnchxccozrp
   */
  instanceIds?: string;
  /**
   * @remarks
   * The end time of the query. Specify the time in the yyyy-MM-dd format. By default, no time limit is applied.
   * 
   * @example
   * 2022-02-01
   */
  maxDate?: string;
  /**
   * @remarks
   * The start time of the query. Specify the time in the yyyy-MM-dd format. By default, no time limit is applied.
   * 
   * @example
   * 2022-01-02
   */
  minDate?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. You do not need to specify this parameter when you export all information.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return per page in a paging query. You do not need to specify this parameter when you export all entries.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      appId: 'AppId',
      dataNames: 'DataNames',
      dataVersions: 'DataVersions',
      ensRegionIds: 'EnsRegionIds',
      instanceIds: 'InstanceIds',
      maxDate: 'MaxDate',
      minDate: 'MinDate',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appId: 'string',
      dataNames: 'string',
      dataVersions: 'string',
      ensRegionIds: { 'type': 'array', 'itemType': 'string' },
      instanceIds: 'string',
      maxDate: 'string',
      minDate: 'string',
      pageNumber: 'number',
      pageSize: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.ensRegionIds)) {
      $dara.Model.validateArray(this.ensRegionIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

