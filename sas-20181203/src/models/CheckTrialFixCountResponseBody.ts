// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CheckTrialFixCountResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the vulnerability can be fixed. Valid values:
   * - **true**: Supported.
   * - **false**: Not supported.
   * 
   * @example
   * true
   */
  canFix?: boolean;
  /**
   * @remarks
   * The number of fix operations to be consumed by this fix.
   * 
   * @example
   * 10
   */
  expendCount?: number;
  /**
   * @remarks
   * The number of remaining available fix operations after the current fix verification passes.
   * 
   * @example
   * 0
   */
  remainCount?: number;
  /**
   * @remarks
   * The number of fixed vulnerabilities.
   * 
   * @example
   * 10
   */
  repairedCount?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 24A20733-10A0-4AF6-BE6B-E3322413BB68
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the edition is a trial edition. Valid values:
   * - **true**: Trial edition.
   * - **false**: Non-trial edition.
   * 
   * @example
   * true
   */
  isTrial?: boolean;
  static names(): { [key: string]: string } {
    return {
      canFix: 'CanFix',
      expendCount: 'ExpendCount',
      remainCount: 'RemainCount',
      repairedCount: 'RepairedCount',
      requestId: 'RequestId',
      isTrial: 'isTrial',
    };
  }

  static types(): { [key: string]: any } {
    return {
      canFix: 'boolean',
      expendCount: 'number',
      remainCount: 'number',
      repairedCount: 'number',
      requestId: 'string',
      isTrial: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

