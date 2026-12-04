// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMetricRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  endTime?: number;
  period?: number;
  region?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  selectInfo?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  startTime?: number;
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'endTime',
      period: 'period',
      region: 'region',
      selectInfo: 'selectInfo',
      startTime: 'startTime',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'number',
      period: 'number',
      region: 'string',
      selectInfo: 'string',
      startTime: 'number',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

