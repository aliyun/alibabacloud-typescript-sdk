// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetHotspotPidListResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The name of the pod to query.
   * 
   * @example
   * sm-20--ee233716-be50-4fe5-83fb-b75ab0476105
   */
  cgroup?: string;
  /**
   * @remarks
   * The list of column names.
   */
  columns?: string[];
  /**
   * @remarks
   * The scope of the pod query.
   * 
   * @example
   * all
   */
  podScope?: string;
  /**
   * @remarks
   * The name of the table to query.
   * 
   * @example
   * prof_atp_java
   */
  table?: string;
  /**
   * @remarks
   * The list of process information.
   */
  values?: string[][];
  static names(): { [key: string]: string } {
    return {
      cgroup: 'cgroup',
      columns: 'columns',
      podScope: 'podScope',
      table: 'table',
      values: 'values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cgroup: 'string',
      columns: { 'type': 'array', 'itemType': 'string' },
      podScope: 'string',
      table: 'string',
      values: { 'type': 'array', 'itemType': { 'type': 'array', 'itemType': 'string' } },
    };
  }

  validate() {
    if(Array.isArray(this.columns)) {
      $dara.Model.validateArray(this.columns);
    }
    if(Array.isArray(this.values)) {
      $dara.Model.validateArray(this.values);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetHotspotPidListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * SysomOpenAPI.InvalidParameter
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   */
  data?: GetHotspotPidListResponseBodyData;
  /**
   * @remarks
   * The returned message.
   * 
   * @example
   * Success
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 2D693121-C925-5154-8DF6-C09A8B369822
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetHotspotPidListResponseBodyData,
      message: 'string',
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

