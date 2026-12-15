// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetHotSpotUniqListResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The name of the queried pod.
   * 
   * @example
   * sm-20--ee233716-be50-4fe5-83fb-b75ab0476105
   */
  cgroup?: string;
  /**
   * @remarks
   * The list of data names.
   */
  columns?: string[];
  /**
   * @remarks
   * The scope of the queried pods.
   * 
   * @example
   * all
   */
  podScope?: string;
  /**
   * @remarks
   * The name of the queried table.
   * 
   * @example
   * prof_atp_java
   */
  table?: string;
  /**
   * @remarks
   * The list of data values.
   */
  values?: string[];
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
      values: { 'type': 'array', 'itemType': 'string' },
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

export class GetHotSpotUniqListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * - `code == Success`: The authorization is successful.
   * - Other status codes indicate that the authorization failed. If the authorization fails, check the `message` field for the detailed fault message.
   * 
   * @example
   * Success
   */
  code?: string;
  /**
   * @remarks
   * The response data.
   */
  data?: GetHotSpotUniqListResponseBodyData;
  /**
   * @remarks
   * The response message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 2D693121-C925-5154-8DF6-C09A8B369822
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the API call is successful.
   * 
   * @example
   * true
   */
  success?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetHotSpotUniqListResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'string',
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

