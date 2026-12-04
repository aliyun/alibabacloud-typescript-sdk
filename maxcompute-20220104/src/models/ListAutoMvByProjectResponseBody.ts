// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAutoMvByProjectResponseBodyDataAutoMvInfoList extends $dara.Model {
  /**
   * @remarks
   * The amount of storage occupied by the view. The unit is specified by costStorageUnit.
   * 
   * @example
   * 5
   */
  costStorage?: number;
  /**
   * @remarks
   * The unit of the storage occupied by the view.
   * 
   * @example
   * GB
   */
  costStorageUnit?: string;
  /**
   * @remarks
   * The number of times the automatic materialized view is used to accelerate jobs.
   * 
   * @example
   * 12
   */
  count?: number;
  /**
   * @remarks
   * The time when the view was created. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1764547200
   */
  createTime?: number;
  /**
   * @remarks
   * The name of the automatic materialized view.
   * 
   * @example
   * mv_sales_daily
   */
  mv?: string;
  /**
   * @remarks
   * The name of the MaxCompute project.
   * 
   * @example
   * example_project
   */
  project?: string;
  /**
   * @remarks
   * The amount of computation data saved. The unit is specified by savedCalculationUnit.
   * 
   * @example
   * 180
   */
  savedCalculation?: number;
  /**
   * @remarks
   * The unit of the saved computation data.
   * 
   * @example
   * GB
   */
  savedCalculationUnit?: string;
  /**
   * @remarks
   * The amount of compute resources saved by using the automatic materialized view. Unit: CU hours.
   * 
   * @example
   * 23.5
   */
  savedCu?: number;
  /**
   * @remarks
   * The job computation time saved. Unit: seconds.
   * 
   * @example
   * 4800
   */
  savedTime?: number;
  /**
   * @remarks
   * The name of the schema to which the view belongs.
   * 
   * @example
   * default
   */
  schema?: string;
  static names(): { [key: string]: string } {
    return {
      costStorage: 'costStorage',
      costStorageUnit: 'costStorageUnit',
      count: 'count',
      createTime: 'createTime',
      mv: 'mv',
      project: 'project',
      savedCalculation: 'savedCalculation',
      savedCalculationUnit: 'savedCalculationUnit',
      savedCu: 'savedCu',
      savedTime: 'savedTime',
      schema: 'schema',
    };
  }

  static types(): { [key: string]: any } {
    return {
      costStorage: 'number',
      costStorageUnit: 'string',
      count: 'number',
      createTime: 'number',
      mv: 'string',
      project: 'string',
      savedCalculation: 'number',
      savedCalculationUnit: 'string',
      savedCu: 'number',
      savedTime: 'number',
      schema: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAutoMvByProjectResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The benefit records of automatic materialized views that meet the query conditions.
   */
  autoMvInfoList?: ListAutoMvByProjectResponseBodyDataAutoMvInfoList[];
  /**
   * @remarks
   * The page number of the current query.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page in the current query.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of records that meet the query conditions.
   * 
   * @example
   * 12
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      autoMvInfoList: 'autoMvInfoList',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoMvInfoList: { 'type': 'array', 'itemType': ListAutoMvByProjectResponseBodyDataAutoMvInfoList },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.autoMvInfoList)) {
      $dara.Model.validateArray(this.autoMvInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAutoMvByProjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of automatic materialized view benefits and the pagination information.
   */
  data?: ListAutoMvByProjectResponseBodyData;
  /**
   * @remarks
   * The error code returned when the request fails.
   * 
   * @example
   * InvalidArgument
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * The specified parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the request.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the API request. Provide this identifier when troubleshooting call issues.
   * 
   * @example
   * 0be3e0aa16667684362147582e038f
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListAutoMvByProjectResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

