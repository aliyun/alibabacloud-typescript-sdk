// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListProjectDrProgressResponseBodyDataDisasterRecoveriesProgress extends $dara.Model {
  /**
   * @remarks
   * The storage disaster recovery status of the project. A value of preparing indicates that the feature is being enabled. A value of inuse indicates that the feature is enabled. A value of shrinking indicates that the feature is being disabled. A value of normal indicates that the storage is restored to normal. A value of failed indicates that the switchover failed. If progress data is missing for a project in the list, the system returns preparing for the project and sets the progress to 0.0.
   * 
   * @example
   * preparing
   */
  drStatus?: string;
  /**
   * @remarks
   * The completion percentage of the current enable or disable operation. Valid values: 0.0 to 1.0. For example, a value of 0.75 indicates that the current operation is 75% complete. The system returns 1.0 if the switchover succeeds, and 0.0 if the switchover fails. The system also returns 1.0 if no objects are included in the statistics during the switchover. You must determine the actual status by checking this value together with drStatus.
   * 
   * @example
   * 0.75
   */
  progress?: number;
  /**
   * @remarks
   * The name of the project that corresponds to the progress record.
   * 
   * @example
   * demo_sales_prod
   */
  projectName?: string;
  static names(): { [key: string]: string } {
    return {
      drStatus: 'drStatus',
      progress: 'progress',
      projectName: 'projectName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      drStatus: 'string',
      progress: 'number',
      projectName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListProjectDrProgressResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of project progress entries on the current page. If an empty list is returned, the pagination fields are omitted from the response.
   */
  disasterRecoveriesProgress?: ListProjectDrProgressResponseBodyDataDisasterRecoveriesProgress[];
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
   * The actual page size.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of disaster recovery registration records that meet the filter conditions.
   * 
   * @example
   * 12
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      disasterRecoveriesProgress: 'disasterRecoveriesProgress',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      disasterRecoveriesProgress: { 'type': 'array', 'itemType': ListProjectDrProgressResponseBodyDataDisasterRecoveriesProgress },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.disasterRecoveriesProgress)) {
      $dara.Model.validateArray(this.disasterRecoveriesProgress);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListProjectDrProgressResponseBody extends $dara.Model {
  /**
   * @remarks
   * The paging query results for the zone-disaster recovery transform progress of projects.
   */
  data?: ListProjectDrProgressResponseBodyData;
  /**
   * @remarks
   * The error code. This field is empty if the query succeeds.
   * 
   * @example
   * NO_PERMISSION
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message. This field is empty if the query succeeds.
   * 
   * @example
   * Access denied.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code in the response body. This field is empty if the query succeeds.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the request. You can use this ID for troubleshooting.
   * 
   * @example
   * 4C10A9B2-301D-4D8F-A772-7EC99C000001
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
      data: ListProjectDrProgressResponseBodyData,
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

