// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSpeedResponseBodyDataDetailValue extends $dara.Model {
  /**
   * @remarks
   * The actual data volume read for completed migration tasks, in bytes.
   * 
   * @example
   * 1048576000
   */
  readSize?: number;
  /**
   * @remarks
   * The planned data volume of completed migration tasks, in bytes.
   * 
   * @example
   * 1073741824
   */
  size?: number;
  /**
   * @remarks
   * The statistical time. The format is yyyy-MM-dd when statistics are collected by day, and yyyy-MM-dd\"T\"HH when statistics are collected by hour.
   * 
   * @example
   * 2025-01-01
   */
  time?: string;
  static names(): { [key: string]: string } {
    return {
      readSize: 'readSize',
      size: 'size',
      time: 'time',
    };
  }

  static types(): { [key: string]: any } {
    return {
      readSize: 'number',
      size: 'number',
      time: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSpeedResponseBodyDataDetail extends $dara.Model {
  /**
   * @remarks
   * The data source ID.
   * 
   * @example
   * 123
   */
  sourceId?: number;
  /**
   * @remarks
   * The data source name.
   * 
   * @example
   * source_demo
   */
  sourceName?: string;
  /**
   * @remarks
   * The list of migration data volumes aggregated by the specified granularity for the data source.
   */
  value?: GetSpeedResponseBodyDataDetailValue[];
  static names(): { [key: string]: string } {
    return {
      sourceId: 'sourceId',
      sourceName: 'sourceName',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sourceId: 'number',
      sourceName: 'string',
      value: { 'type': 'array', 'itemType': GetSpeedResponseBodyDataDetailValue },
    };
  }

  validate() {
    if(Array.isArray(this.value)) {
      $dara.Model.validateArray(this.value);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSpeedResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of statistics on the migration data volume for each data source.
   */
  detail?: GetSpeedResponseBodyDataDetail[];
  static names(): { [key: string]: string } {
    return {
      detail: 'detail',
    };
  }

  static types(): { [key: string]: any } {
    return {
      detail: { 'type': 'array', 'itemType': GetSpeedResponseBodyDataDetail },
    };
  }

  validate() {
    if(Array.isArray(this.detail)) {
      $dara.Model.validateArray(this.detail);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSpeedResponseBody extends $dara.Model {
  /**
   * @remarks
   * The migration speed statistics.
   */
  data?: GetSpeedResponseBodyData;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3C83E
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetSpeedResponseBodyData,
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

