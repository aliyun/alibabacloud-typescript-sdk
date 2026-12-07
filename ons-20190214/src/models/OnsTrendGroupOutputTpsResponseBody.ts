// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsTrendGroupOutputTpsResponseBodyDataRecordsStatsDataDo extends $dara.Model {
  x?: number;
  y?: number;
  static names(): { [key: string]: string } {
    return {
      x: 'X',
      y: 'Y',
    };
  }

  static types(): { [key: string]: any } {
    return {
      x: 'number',
      y: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OnsTrendGroupOutputTpsResponseBodyDataRecords extends $dara.Model {
  statsDataDo?: OnsTrendGroupOutputTpsResponseBodyDataRecordsStatsDataDo[];
  static names(): { [key: string]: string } {
    return {
      statsDataDo: 'StatsDataDo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      statsDataDo: { 'type': 'array', 'itemType': OnsTrendGroupOutputTpsResponseBodyDataRecordsStatsDataDo },
    };
  }

  validate() {
    if(Array.isArray(this.statsDataDo)) {
      $dara.Model.validateArray(this.statsDataDo);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OnsTrendGroupOutputTpsResponseBodyData extends $dara.Model {
  records?: OnsTrendGroupOutputTpsResponseBodyDataRecords;
  /**
   * @remarks
   * The name of the table.
   * 
   * @example
   * TopicXXX@GID_XXXReceive Trend Chart
   */
  title?: string;
  /**
   * @remarks
   * The unit of the x-axis. The time is measured in ms.
   * 
   * @example
   * ms
   */
  XUnit?: string;
  /**
   * @remarks
   * The unit of the y-axis. The value can be the number of consumed messages (msg) or the TPS for message consumption (msg/min).
   * 
   * @example
   * msg
   */
  YUnit?: string;
  static names(): { [key: string]: string } {
    return {
      records: 'Records',
      title: 'Title',
      XUnit: 'XUnit',
      YUnit: 'YUnit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      records: OnsTrendGroupOutputTpsResponseBodyDataRecords,
      title: 'string',
      XUnit: 'string',
      YUnit: 'string',
    };
  }

  validate() {
    if(this.records && typeof (this.records as any).validate === 'function') {
      (this.records as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OnsTrendGroupOutputTpsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: OnsTrendGroupOutputTpsResponseBodyData;
  /**
   * @remarks
   * The ID of the request. This is a common parameter. Each request has a unique ID that you can use to troubleshoot issues.
   * 
   * @example
   * CE57AEDC-8FD2-43ED-8E3B-1F878077****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: OnsTrendGroupOutputTpsResponseBodyData,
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

