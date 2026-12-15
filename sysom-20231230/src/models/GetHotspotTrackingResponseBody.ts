// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetHotspotTrackingResponseBodyDataFlame extends $dara.Model {
  /**
   * @remarks
   * The list of column names.
   */
  columns?: string[];
  /**
   * @remarks
   * The list of flame graph data.
   */
  values?: string[][];
  static names(): { [key: string]: string } {
    return {
      columns: 'columns',
      values: 'values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      columns: { 'type': 'array', 'itemType': 'string' },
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

export class GetHotspotTrackingResponseBodyDataSeries extends $dara.Model {
  /**
   * @remarks
   * The list of column names.
   */
  columns?: string[];
  /**
   * @remarks
   * The list of hot spot time series data.
   */
  values?: string[][];
  static names(): { [key: string]: string } {
    return {
      columns: 'columns',
      values: 'values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      columns: { 'type': 'array', 'itemType': 'string' },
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

export class GetHotspotTrackingResponseBodyData extends $dara.Model {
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
   * The flame graph data.
   */
  flame?: GetHotspotTrackingResponseBodyDataFlame;
  /**
   * @remarks
   * The pod scope for the query.
   * 
   * @example
   * all
   */
  podScope?: string;
  /**
   * @remarks
   * The list of data.
   */
  series?: GetHotspotTrackingResponseBodyDataSeries;
  /**
   * @remarks
   * The name of the table to query.
   * 
   * @example
   * prof_atp_java
   */
  table?: string;
  static names(): { [key: string]: string } {
    return {
      cgroup: 'cgroup',
      flame: 'flame',
      podScope: 'podScope',
      series: 'series',
      table: 'table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cgroup: 'string',
      flame: GetHotspotTrackingResponseBodyDataFlame,
      podScope: 'string',
      series: GetHotspotTrackingResponseBodyDataSeries,
      table: 'string',
    };
  }

  validate() {
    if(this.flame && typeof (this.flame as any).validate === 'function') {
      (this.flame as any).validate();
    }
    if(this.series && typeof (this.series as any).validate === 'function') {
      (this.series as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetHotspotTrackingResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * SysomOpenAPI.ServerError
   */
  code?: string;
  /**
   * @remarks
   * The response data.
   */
  data?: GetHotspotTrackingResponseBodyData;
  /**
   * @remarks
   * The response message.
   * 
   * @example
   * Success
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
      data: GetHotspotTrackingResponseBodyData,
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

