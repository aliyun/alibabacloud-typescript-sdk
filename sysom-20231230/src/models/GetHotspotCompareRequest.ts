// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetHotspotCompareRequest extends $dara.Model {
  /**
   * @remarks
   * The first end time.
   * 
   * This parameter is required.
   * 
   * @example
   * 1725415774000
   */
  beg1End?: number;
  /**
   * @remarks
   * The first start time.
   * 
   * This parameter is required.
   * 
   * @example
   * 1725415474000
   */
  beg1Start?: number;
  /**
   * @remarks
   * The second end time.
   * 
   * This parameter is required.
   * 
   * @example
   * 1725415774000
   */
  beg2End?: number;
  /**
   * @remarks
   * The second start time.
   * 
   * This parameter is required.
   * 
   * @example
   * 1725415474000
   */
  beg2Start?: number;
  /**
   * @remarks
   * The hot spot type.
   * 
   * @example
   * alloc
   */
  hotType?: string;
  /**
   * @remarks
   * The first instance.
   * 
   * This parameter is required.
   * 
   * @example
   * i-2zei55fwj8nnu31h3z46"
   */
  instance1?: string;
  /**
   * @remarks
   * The second instance.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  instance2?: string;
  /**
   * @remarks
   * The process of the first instance.
   * 
   * @example
   * 0
   */
  pid1?: number;
  /**
   * @remarks
   * The process of the second instance.
   * 
   * @example
   * 12345
   */
  pid2?: number;
  /**
   * @remarks
   * The name of the table to query.
   * 
   * This parameter is required.
   * 
   * @example
   * prof_on
   */
  table?: string;
  static names(): { [key: string]: string } {
    return {
      beg1End: 'beg1_end',
      beg1Start: 'beg1_start',
      beg2End: 'beg2_end',
      beg2Start: 'beg2_start',
      hotType: 'hot_type',
      instance1: 'instance1',
      instance2: 'instance2',
      pid1: 'pid1',
      pid2: 'pid2',
      table: 'table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beg1End: 'number',
      beg1Start: 'number',
      beg2End: 'number',
      beg2Start: 'number',
      hotType: 'string',
      instance1: 'string',
      instance2: 'string',
      pid1: 'number',
      pid2: 'number',
      table: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

