// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class Chart extends $dara.Model {
  /**
   * @remarks
   * action
   * 
   * This parameter is required.
   * 
   * @example
   * {
   *   "type": "drilldown",
   *   "openLogstore": {
   *     "logstore": "nginx-access-log",
   *     "query": "status: 500"
   *   }
   * }
   */
  action?: { [key: string]: any };
  /**
   * @remarks
   * The chart display configuration.
   * 
   * This parameter is required.
   * 
   * @example
   * {
   *   "xAxis": ["time"],
   *   "yAxis": ["count"],
   *   "xPos": 0,
   *   "yPos": 0,
   *   "width": 10,
   *   "height": 8,
   *   "showTitle": true,
   *   "showLegend": true,
   *   "legendPosition": "bottom",
   *   "lineWidth": 2,
   *   "showPoint": true,
   *   "fillArea": false
   * }
   */
  display?: { [key: string]: any };
  /**
   * @remarks
   * The query configuration.
   * 
   * This parameter is required.
   * 
   * @example
   * {
   *   "logstore": "nginx-access-log",
   *   "query": "(*)| SELECT date_format(__time__ - __time__ % 60, \"%H:%i:%s\") as time, count(1) as count GROUP BY time ORDER BY time",
   *   "timeSpanType": "Relative",
   *   "start": "-1h",
   *   "end": "now"
   * }
   */
  search?: { [key: string]: any };
  /**
   * @remarks
   * The chart title.
   * 
   * This parameter is required.
   * 
   * @example
   * my-chart
   */
  title?: string;
  /**
   * @remarks
   * The chart type.
   * 
   * This parameter is required.
   * 
   * @example
   * linepro
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      action: 'action',
      display: 'display',
      search: 'search',
      title: 'title',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      display: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      search: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      title: 'string',
      type: 'string',
    };
  }

  validate() {
    if(this.action) {
      $dara.Model.validateMap(this.action);
    }
    if(this.display) {
      $dara.Model.validateMap(this.display);
    }
    if(this.search) {
      $dara.Model.validateMap(this.search);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

