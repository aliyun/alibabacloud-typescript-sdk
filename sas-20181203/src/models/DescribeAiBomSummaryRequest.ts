// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAiBomSummaryRequest extends $dara.Model {
  /**
   * @remarks
   * The business type. Valid values:
   * - **ai_bom**: AI-BOM.
   * - **ai_bom_risk**: AI asset risk trend.
   * - **secret_key**: Secret key asset.
   * - **exposure**: Exposed asset. The match is case-insensitive. Invalid values are processed as **ai_bom**.
   * 
   * This parameter is required.
   * 
   * @example
   * ai_bom
   */
  bizType?: string;
  /**
   * @remarks
   * The end time of the query. The value is a UNIX timestamp in milliseconds. This parameter is required when BizType is set to **ai_bom_risk**. The time range between StartTime and this parameter must not exceed 20 data points per day, and you can query data for up to the last 8 days.
   * 
   * @example
   * 1657331224669
   */
  endTime?: number;
  /**
   * @remarks
   * The extended parameter. This parameter is required when BizType is set to **secret_key**.
   * 
   * @example
   * ecs
   */
  extend?: string;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The start time of the query. The value is a UNIX timestamp in milliseconds. This parameter is required when BizType is set to **ai_bom_risk**.
   * 
   * @example
   * 1657244824669
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      bizType: 'BizType',
      endTime: 'EndTime',
      extend: 'Extend',
      lang: 'Lang',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizType: 'string',
      endTime: 'number',
      extend: 'string',
      lang: 'string',
      startTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

