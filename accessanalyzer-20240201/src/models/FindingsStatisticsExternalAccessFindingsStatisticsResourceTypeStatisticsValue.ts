// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class FindingsStatisticsExternalAccessFindingsStatisticsResourceTypeStatisticsValue extends $dara.Model {
  /**
   * @remarks
   * The number of active findings with external access for the resource type.
   * 
   * @example
   * 10
   */
  totalActiveCrossAccount?: number;
  /**
   * @remarks
   * The number of active findings with public access for the resource type.
   * 
   * @example
   * 5
   */
  totalActivePublic?: number;
  static names(): { [key: string]: string } {
    return {
      totalActiveCrossAccount: 'TotalActiveCrossAccount',
      totalActivePublic: 'TotalActivePublic',
    };
  }

  static types(): { [key: string]: any } {
    return {
      totalActiveCrossAccount: 'number',
      totalActivePublic: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

