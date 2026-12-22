// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class HealthSummary extends $dara.Model {
  /**
   * @remarks
   * The bad count.
   * 
   * @example
   * 2
   */
  badCount?: number;
  /**
   * @remarks
   * The good count.
   * 
   * @example
   * 2
   */
  goodCount?: number;
  /**
   * @remarks
   * The none count.
   * 
   * @example
   * 0
   */
  noneCount?: number;
  /**
   * @remarks
   * The stopped count.
   * 
   * @example
   * 2
   */
  stoppedCount?: number;
  /**
   * @remarks
   * The total count of component instances.
   * 
   * @example
   * 8
   */
  totalCount?: number;
  /**
   * @remarks
   * The unknown count.
   * 
   * @example
   * 0
   */
  unknownCount?: number;
  /**
   * @remarks
   * The warning count.
   * 
   * @example
   * 2
   */
  warningCount?: number;
  static names(): { [key: string]: string } {
    return {
      badCount: 'BadCount',
      goodCount: 'GoodCount',
      noneCount: 'NoneCount',
      stoppedCount: 'StoppedCount',
      totalCount: 'TotalCount',
      unknownCount: 'UnknownCount',
      warningCount: 'WarningCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      badCount: 'number',
      goodCount: 'number',
      noneCount: 'number',
      stoppedCount: 'number',
      totalCount: 'number',
      unknownCount: 'number',
      warningCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

