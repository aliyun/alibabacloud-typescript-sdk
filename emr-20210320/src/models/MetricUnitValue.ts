// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MetricUnitValue extends $dara.Model {
  /**
   * @remarks
   * The metric name.
   * 
   * @example
   * YarnRootAvailableMemoryUsage
   */
  metricName?: string;
  /**
   * @remarks
   * The metric unit.
   * 
   * @example
   * %
   */
  metricUnit?: string;
  static names(): { [key: string]: string } {
    return {
      metricName: 'MetricName',
      metricUnit: 'MetricUnit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      metricName: 'string',
      metricUnit: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

