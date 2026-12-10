// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMaterializedViewJobInfoResponseBodyDataMaterializedViewJobInfoList extends $dara.Model {
  /**
   * @remarks
   * The computation volume consumed by the job, which is calculated by multiplying the scanned data volume by the complexity.
   * 
   * @example
   * 5368709120
   */
  costCalculation?: number;
  /**
   * @remarks
   * The amount of compute resources consumed by the job, in CU hours.
   * 
   * @example
   * 30
   */
  costCu?: number;
  /**
   * @remarks
   * The running duration of the job, in seconds.
   * 
   * @example
   * 420
   */
  costTime?: number;
  /**
   * @remarks
   * The node ID in the external scheduling system. This field can be omitted if no scheduling node is associated.
   * 
   * @example
   * 12345678
   */
  extNodeId?: string;
  /**
   * @remarks
   * The project ID in the external scheduling system. This field can be omitted if no scheduling project is associated.
   * 
   * @example
   * 12345
   */
  extProjectId?: string;
  /**
   * @remarks
   * The task ID in the external scheduling system. This field can be omitted if no scheduling task is associated.
   * 
   * @example
   * 87654321
   */
  extTaskId?: string;
  /**
   * @remarks
   * The ID of the job instance that uses the materialized view.
   * 
   * @example
   * 20261120000000000g1a2b3c4
   */
  instId?: string;
  /**
   * @remarks
   * The name of the materialized view.
   * 
   * @example
   * mv_sales_daily
   */
  mvName?: string;
  /**
   * @remarks
   * The name of the MaxCompute project.
   * 
   * @example
   * example_project
   */
  mvProject?: string;
  /**
   * @remarks
   * The name of the schema to which the materialized view belongs.
   * 
   * @example
   * default
   */
  mvSchema?: string;
  /**
   * @remarks
   * The project to which the job instance belongs.
   * 
   * @example
   * example_project
   */
  project?: string;
  /**
   * @remarks
   * The computation volume saved by using the materialized view, which is calculated by multiplying the scanned data volume by the complexity.
   * 
   * @example
   * 1073741824
   */
  savedCalculation?: number;
  /**
   * @remarks
   * The amount of compute resources saved by using the view, in CU hours.
   * 
   * @example
   * 12
   */
  savedCu?: number;
  /**
   * @remarks
   * The job running duration saved by using the materialized view, in seconds.
   * 
   * @example
   * 120
   */
  savedTime?: number;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * null
   * 
   * @deprecated
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      costCalculation: 'costCalculation',
      costCu: 'costCu',
      costTime: 'costTime',
      extNodeId: 'extNodeId',
      extProjectId: 'extProjectId',
      extTaskId: 'extTaskId',
      instId: 'instId',
      mvName: 'mvName',
      mvProject: 'mvProject',
      mvSchema: 'mvSchema',
      project: 'project',
      savedCalculation: 'savedCalculation',
      savedCu: 'savedCu',
      savedTime: 'savedTime',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      costCalculation: 'number',
      costCu: 'number',
      costTime: 'number',
      extNodeId: 'string',
      extProjectId: 'string',
      extTaskId: 'string',
      instId: 'string',
      mvName: 'string',
      mvProject: 'string',
      mvSchema: 'string',
      project: 'string',
      savedCalculation: 'number',
      savedCu: 'number',
      savedTime: 'number',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListMaterializedViewJobInfoResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The jobs that use the materialized view and the associated benefits.
   */
  materializedViewJobInfoList?: ListMaterializedViewJobInfoResponseBodyDataMaterializedViewJobInfoList[];
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The current number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of records that meet the specified conditions.
   * 
   * @example
   * 12
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      materializedViewJobInfoList: 'materializedViewJobInfoList',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      materializedViewJobInfoList: { 'type': 'array', 'itemType': ListMaterializedViewJobInfoResponseBodyDataMaterializedViewJobInfoList },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.materializedViewJobInfoList)) {
      $dara.Model.validateArray(this.materializedViewJobInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListMaterializedViewJobInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details and pagination information of materialized view jobs.
   */
  data?: ListMaterializedViewJobInfoResponseBodyData;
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
   * The unique identifier of the API request. Provide this identifier when troubleshooting API call issues.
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
      data: ListMaterializedViewJobInfoResponseBodyData,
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

