// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAutoMvProjectsResponseBodyDataDataList extends $dara.Model {
  /**
   * @remarks
   * Indicates whether automatic materialized views are enabled.
   */
  enable?: boolean;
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
   * The storage quota for automatic materialized views, in GB. A value of -1 indicates that no quota is configured.
   * 
   * @example
   * 100
   */
  storageSize?: number;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This operation does not populate this field.
   * 
   * @deprecated
   */
  systemGrayscale?: boolean;
  static names(): { [key: string]: string } {
    return {
      enable: 'enable',
      project: 'project',
      storageSize: 'storageSize',
      systemGrayscale: 'systemGrayscale',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enable: 'boolean',
      project: 'string',
      storageSize: 'number',
      systemGrayscale: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAutoMvProjectsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of automatic materialized view configurations for the projects.
   */
  dataList?: ListAutoMvProjectsResponseBodyDataDataList[];
  /**
   * @remarks
   * The pagination cursor for the next page.
   * 
   * @example
   * example_next_marker
   */
  marker?: string;
  /**
   * @remarks
   * The maximum number of records returned on the current page.
   * 
   * @example
   * 10
   */
  maxItem?: number;
  static names(): { [key: string]: string } {
    return {
      dataList: 'dataList',
      marker: 'marker',
      maxItem: 'maxItem',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataList: { 'type': 'array', 'itemType': ListAutoMvProjectsResponseBodyDataDataList },
      marker: 'string',
      maxItem: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.dataList)) {
      $dara.Model.validateArray(this.dataList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAutoMvProjectsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of project configurations and the cursor pagination information.
   */
  data?: ListAutoMvProjectsResponseBodyData;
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
   * The unique identifier of the API request. Provide this identifier when you troubleshoot call issues.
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
      data: ListAutoMvProjectsResponseBodyData,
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

